import { useEffect, useRef, useState, type ComponentRef } from 'react';
import { Animated, PanResponder, View } from 'react-native';

import type { FarmerActivity } from '@/components/FarmerSprite';

type Point = { x: number; y: number };
type WorldBounds = Point & { width: number; height: number };
type Obstacle = { left: number; top: number; right: number; bottom: number };
type PanHandlers = ReturnType<typeof PanResponder.create>['panHandlers'];
type MovementOptions = {
  initialPosition?: Point;
  worldScale?: Point;
};

const PLAYER_SPEED = 170;
const MOVE_STOP_DELAY = 110;
const DIRECTIONS = ['→', '↘', '↓', '↙', '←', '↖', '↑', '↗'];

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

export function useFarmerMovement({
  initialPosition = { x: 0.5, y: 0.58 },
  worldScale = { x: 1, y: 1 },
}: MovementOptions = {}) {
  const worldRef = useRef<ComponentRef<typeof View> | null>(null);
  const bounds = useRef<WorldBounds>({ x: 0, y: 0, width: 0, height: 0 });
  const mapSizeRef = useRef<Point>({ x: 0, y: 0 });
  const obstacles = useRef<Obstacle[]>([]);
  const coordinates = useRef<Point>({ x: 0, y: 0 });
  const screenCoordinates = useRef<Point>({ x: 0, y: 0 });
  const cameraOffset = useRef<Point>({ x: 0, y: 0 });
  const ready = useRef(false);
  const active = useRef(false);
  const vector = useRef<Point>({ x: 0, y: 0 });
  const destination = useRef<{ point: Point; onArrival?: () => void } | null>(null);
  const lastTouchDelta = useRef<Point>({ x: 0, y: 0 });
  const lastFrame = useRef(0);
  const frame = useRef<number | null>(null);
  const movementTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const actionTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const facingRef = useRef('↓');
  const [position] = useState(() => new Animated.ValueXY({ x: 0, y: 0 }));
  const [camera] = useState(() => new Animated.ValueXY({ x: 0, y: 0 }));
  const [facing, setFacing] = useState('↓');
  const [activity, setActivity] = useState<FarmerActivity>('idle');
  const [panHandlers, setPanHandlers] = useState<PanHandlers | null>(null);
  const [viewportSize, setViewportSize] = useState<Point>({ x: 0, y: 0 });
  const [mapSize, setMapSize] = useState<Point>({ x: 0, y: 0 });

  const updateCamera = () => {
    const viewport = bounds.current;
    const map = mapSizeRef.current;
    const player = coordinates.current;
    const offset = {
      x: clamp(player.x - viewport.width / 2, 0, Math.max(0, map.x - viewport.width)),
      y: clamp(player.y - viewport.height / 2, 0, Math.max(0, map.y - viewport.height)),
    };

    cameraOffset.current = offset;
    screenCoordinates.current = { x: player.x - offset.x, y: player.y - offset.y };
    position.setValue(screenCoordinates.current);
    camera.setValue({ x: -offset.x, y: -offset.y });
  };

  const measureWorld = () => {
    worldRef.current?.measureInWindow((x, y, width, height) => {
      if (width === 0 || height === 0) return;
      const previousMap = mapSizeRef.current;
      const nextMap = { x: width * worldScale.x, y: height * worldScale.y };
      bounds.current = { x, y, width, height };
      mapSizeRef.current = nextMap;
      const viewWidth = nextMap.x / worldScale.x;
      const viewHeight = nextMap.y / worldScale.y;
      const farmLeft = viewWidth * 0.02;
      const buildingRowWidth = viewWidth * 1.08 * 0.55;
      const buildingCenters = [0.0685, 0.2205, 0.3725, 0.5245];
      obstacles.current = [
        ...buildingCenters.map((center) => ({
          left: farmLeft + buildingRowWidth * center - 25,
          right: farmLeft + buildingRowWidth * center + 25,
          top: viewHeight * 0.45 + 4,
          bottom: viewHeight * 0.45 + 45,
        })),
        ...[
          { x: 0.01, y: 0.42, w: 84, h: 72 },
          { x: 0.21, y: 0.36, w: 56, h: 48 },
          { x: 0.78, y: 0.39, w: 66, h: 58 },
          { x: 0.91, y: 0.47, w: 84, h: 72 },
        ].map((tree) => ({
          left: nextMap.x * tree.x + 5,
          right: nextMap.x * tree.x + tree.w - 5,
          top: nextMap.y * tree.y + 26,
          bottom: nextMap.y * tree.y + tree.h,
        })),
        ...[
          { x: 2.303, y: 0.472, w: 0.226, h: 67 },
          { x: 3.059, y: 0.472, w: 0.226, h: 67 },
        ].map((building) => ({
          left: viewWidth * building.x,
          right: viewWidth * (building.x + building.w),
          top: viewHeight * building.y,
          bottom: viewHeight * building.y + building.h,
        })),
        { left: viewWidth * 2.303, right: viewWidth * 2.529, top: viewHeight * 1.1484 - 67, bottom: viewHeight * 1.1484 },
        { left: viewWidth * 3.059, right: viewWidth * 3.285, top: viewHeight * 1.1484 - 67, bottom: viewHeight * 1.1484 },
        {
          left: viewWidth * 4.3,
          right: viewWidth * 4.3 + 100,
          top: viewHeight * 0.82 + 30,
          bottom: viewHeight * 0.82 + 88,
        },
        {
          left: nextMap.x - 320,
          right: nextMap.x - 90,
          top: nextMap.y - 240,
          bottom: nextMap.y - 80,
        },
      ];
      setViewportSize({ x: width, y: height });
      setMapSize(nextMap);

      if (!ready.current) {
        coordinates.current = { x: nextMap.x * initialPosition.x, y: nextMap.y * initialPosition.y };
        ready.current = true;
      } else if (previousMap.x > 0 && previousMap.y > 0) {
        coordinates.current = {
          x: clamp((coordinates.current.x / previousMap.x) * nextMap.x, 22, nextMap.x - 22),
          y: clamp((coordinates.current.y / previousMap.y) * nextMap.y, 26, nextMap.y - 26),
        };
      }

      updateCamera();
    });
  };

  const isNear = (pageX: number, pageY: number, radius = 58) => {
    if (!ready.current) return false;
    const world = bounds.current;
    return Math.hypot(
      pageX - world.x - screenCoordinates.current.x,
      pageY - world.y - screenCoordinates.current.y,
    ) <= radius;
  };

  const toWorldPosition = (pageX: number, pageY: number): Point => ({
    x: pageX - bounds.current.x + cameraOffset.current.x,
    y: pageY - bounds.current.y + cameraOffset.current.y,
  });

  const getWorldPosition = () => ({ ...coordinates.current });

  const isNearWorldPosition = (point: Point, radius = 58) =>
    ready.current && Math.hypot(point.x - coordinates.current.x, point.y - coordinates.current.y) <= radius;

  const walkTo = (pageX: number, pageY: number, onArrival?: () => void) => {
    if (!ready.current) return;
    const target = toWorldPosition(pageX, pageY);
    const obstacle = obstacles.current.find((item) =>
      target.x + 10 > item.left && target.x - 10 < item.right &&
      target.y + 10 > item.top && target.y - 10 < item.bottom,
    );
    if (obstacle) {
      const escapes = [
        { x: obstacle.left - 18, y: clamp(target.y, obstacle.top, obstacle.bottom) },
        { x: obstacle.right + 18, y: clamp(target.y, obstacle.top, obstacle.bottom) },
        { x: clamp(target.x, obstacle.left, obstacle.right), y: obstacle.top - 18 },
        { x: clamp(target.x, obstacle.left, obstacle.right), y: obstacle.bottom + 18 },
      ];
      escapes.sort((a, b) => Math.hypot(a.x - coordinates.current.x, a.y - coordinates.current.y) - Math.hypot(b.x - coordinates.current.x, b.y - coordinates.current.y));
      target.x = clamp(escapes[0].x, 22, mapSizeRef.current.x - 22);
      target.y = clamp(escapes[0].y, 26, mapSizeRef.current.y - 26);
    }
    destination.current = { point: target, onArrival };
    if (movementTimer.current) clearTimeout(movementTimer.current);
    active.current = true;
    setActivity('walking');
    if (frame.current === null) {
      lastFrame.current = 0;
      frame.current = requestAnimationFrame(tickRef.current);
    }
  };

  const stopMovement = () => {
    active.current = false;
    vector.current = { x: 0, y: 0 };
    lastFrame.current = 0;
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = null;
    if (movementTimer.current) clearTimeout(movementTimer.current);
    movementTimer.current = null;
    setActivity('idle');
  };

  const playAction = (nextActivity: FarmerActivity) => {
    if (actionTimer.current) clearTimeout(actionTimer.current);
    setActivity(nextActivity);
    actionTimer.current = setTimeout(() => {
      actionTimer.current = null;
      if (!active.current) setActivity('idle');
    }, 620);
  };

  const tickRef = useRef<(time: number) => void>(() => {});

  useEffect(() => {
    const tick = (time: number) => {
      if (!active.current) {
        frame.current = null;
        return;
      }

      const elapsed = lastFrame.current === 0 ? 0 : Math.min((time - lastFrame.current) / 1000, 0.05);
      lastFrame.current = time;
      const current = coordinates.current;
      const map = mapSizeRef.current;
      const target = destination.current;
      if (target) {
        const dx = target.point.x - current.x;
        const dy = target.point.y - current.y;
        const distance = Math.hypot(dx, dy);
        if (distance <= 22) {
          coordinates.current = target.point;
          destination.current = null;
          active.current = false;
          vector.current = { x: 0, y: 0 };
          frame.current = null;
          setActivity('idle');
          updateCamera();
          target.onArrival?.();
          return;
        }
        vector.current = { x: dx / distance, y: dy / distance };
        const directionIndex =
          (Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) + DIRECTIONS.length) % DIRECTIONS.length;
        const nextFacing = DIRECTIONS[directionIndex];
        if (nextFacing !== facingRef.current) {
          facingRef.current = nextFacing;
          setFacing(nextFacing);
        }
      }
      const next = {
        x: clamp(current.x + vector.current.x * PLAYER_SPEED * elapsed, 22, map.x - 22),
        y: clamp(current.y + vector.current.y * PLAYER_SPEED * elapsed, 26, map.y - 26),
      };

      const collides = (point: Point) => obstacles.current.some((obstacle) =>
        point.x + 10 > obstacle.left && point.x - 10 < obstacle.right &&
        point.y + 10 > obstacle.top && point.y - 10 < obstacle.bottom,
      );
      if (collides(next)) {
        const horizontal = { ...next, y: current.y };
        const vertical = { ...next, x: current.x };
        if (!collides(horizontal)) next.y = current.y;
        else if (!collides(vertical)) next.x = current.x;
        else {
          if (target) {
            destination.current = null;
            active.current = false;
            frame.current = null;
            setActivity('idle');
            return;
          }
          next.x = current.x;
          next.y = current.y;
        }
      }

      if (next.x !== current.x || next.y !== current.y) {
        coordinates.current = next;
        updateCamera();
      }
      frame.current = requestAnimationFrame(tick);
    };

    tickRef.current = tick;

    const responder = PanResponder.create({
      onStartShouldSetPanResponder: () => false,
      onMoveShouldSetPanResponderCapture: (_, gesture) =>
        Math.abs(gesture.dx) > 5 || Math.abs(gesture.dy) > 5,
      onPanResponderGrant: () => {
        destination.current = null;
        active.current = true;
        lastTouchDelta.current = { x: 0, y: 0 };
        lastFrame.current = 0;
        frame.current = requestAnimationFrame(tick);
      },
      onPanResponderMove: (_, gesture) => {
        const delta = {
          x: gesture.dx - lastTouchDelta.current.x,
          y: gesture.dy - lastTouchDelta.current.y,
        };
        lastTouchDelta.current = { x: gesture.dx, y: gesture.dy };
        const length = Math.hypot(delta.x, delta.y);
        if (length < 2) return;
        vector.current = { x: delta.x / length, y: delta.y / length };
        const directionIndex =
          (Math.round(Math.atan2(delta.y, delta.x) / (Math.PI / 4)) + DIRECTIONS.length) %
          DIRECTIONS.length;
        const nextFacing = DIRECTIONS[directionIndex];
        if (nextFacing !== facingRef.current) {
          facingRef.current = nextFacing;
          setFacing(nextFacing);
        }
        setActivity('walking');
        if (movementTimer.current) clearTimeout(movementTimer.current);
        movementTimer.current = setTimeout(stopMovement, MOVE_STOP_DELAY);
      },
      onPanResponderRelease: stopMovement,
      onPanResponderTerminate: stopMovement,
      onPanResponderTerminationRequest: () => false,
    });

    setPanHandlers(responder.panHandlers);
    return () => {
      active.current = false;
      if (frame.current !== null) cancelAnimationFrame(frame.current);
      if (movementTimer.current) clearTimeout(movementTimer.current);
      if (actionTimer.current) clearTimeout(actionTimer.current);
    };
  }, [camera, position, worldScale.x, worldScale.y]);

  return {
    worldRef,
    measureWorld,
    panHandlers: panHandlers ?? {},
    position,
    camera,
    viewportSize,
    mapSize,
    facing,
    activity,
    isNear,
    toWorldPosition,
    getWorldPosition,
    isNearWorldPosition,
    walkTo,
    playAction,
  };
}
