import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { PixelSprite, type SpriteId } from '@/components/PixelSprite';
import type { Operation } from '@/types/farm';
import { generateMathQuestion } from '@/utils/mathGenerator';

type MathModalProps = {
  level: number;
  operation: Operation;
  title: string;
  emoji: string;
  sprite?: SpriteId;
  description: string;
  onClose: () => void;
  onCorrect: () => void;
};

const operationNames: Record<Operation, string> = {
  addition: 'adição',
  subtraction: 'subtração',
  multiplication: 'multiplicação',
  division: 'divisão',
};

export function MathModal({
  level,
  operation,
  title,
  emoji,
  sprite,
  description,
  onClose,
  onCorrect,
}: MathModalProps) {
  const [question, setQuestion] = useState(() => generateMathQuestion(level, operation));
  const [answer, setAnswer] = useState('');
  const [message, setMessage] = useState('');

  const checkAnswer = () => {
    if (answer.trim() === '' || !Number.isFinite(Number(answer))) {
      setMessage('Digite sua resposta e vamos tentar juntos 😊');
      return;
    }
    if (Number(answer) === question.answer) {
      onCorrect();
      return;
    }
    setMessage('Quase! Aqui vai outra continha. Você consegue! 💚');
    setQuestion(generateMathQuestion(level, operation));
    setAnswer('');
  };

  return (
    <View accessibilityViewIsModal style={styles.overlay}>
      <LinearGradient colors={['#FFFEF1', '#F1F8E3', '#EAF3DF']} style={styles.card}>
        <Pressable accessibilityRole="button" accessibilityLabel="Fechar" onPress={onClose} style={styles.close}>
          <Text style={styles.closeText}>✕</Text>
        </Pressable>
<<<<<<< Updated upstream
        {sprite ? <PixelSprite sprite={sprite} size={40} /> : <Text style={styles.illustration}>{emoji}</Text>}
=======
        <Text pointerEvents="none" style={styles.cornerSparkle}>✧　✦</Text>
        <Text style={styles.illustration}>{emoji}</Text>
>>>>>>> Stashed changes
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
        <View style={styles.questionBox}>
          <Text style={styles.question}>{question.prompt}</Text>
        </View>
        <TextInput
          accessibilityLabel="Sua resposta"
          keyboardType="number-pad"
          maxLength={3}
          onChangeText={setAnswer}
          onSubmitEditing={checkAnswer}
          placeholder="Sua resposta"
          placeholderTextColor="#A1AA9F"
          returnKeyType="done"
          style={styles.input}
          value={answer}
        />
        {message ? <Text accessibilityLiveRegion="polite" style={styles.message}>{message}</Text> : null}
        <Pressable accessibilityRole="button" onPress={checkAnswer} style={styles.answerButton}>
          <Text style={styles.answerButtonText}>Responder 🌟</Text>
        </Pressable>
        <Text style={styles.category}>Matemática da fazenda · {operationNames[operation]}</Text>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
<<<<<<< Updated upstream
  overlay: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, zIndex: 20, elevation: 20, backgroundColor: 'rgba(25,42,30,0.58)', justifyContent: 'center', alignItems: 'center', paddingHorizontal: 20 },
  card: { width: '100%', maxWidth: 430, alignItems: 'center', backgroundColor: '#F3E4BD', borderColor: '#77543A', borderWidth: 4, padding: 16 },
  close: { position: 'absolute', top: 3, right: 5, width: 30, height: 30, backgroundColor: '#E8D4A8', alignItems: 'center', justifyContent: 'center' },
  closeText: { color: '#68756A', fontSize: 14, fontWeight: '800' },
  illustration: { fontSize: 35 },
  title: { color: '#344B37', fontSize: 16, fontWeight: '900', textAlign: 'center', marginTop: 3 },
  description: { color: '#6F6958', fontSize: 11, textAlign: 'center', marginTop: 4, lineHeight: 16 },
  questionBox: { width: '100%', backgroundColor: '#E4EBCB', borderColor: '#9BA675', borderWidth: 2, paddingVertical: 9, paddingHorizontal: 12, alignItems: 'center', marginTop: 11 },
  question: { color: '#3C6944', fontSize: 19, fontWeight: '900', lineHeight: 25, textAlign: 'center' },
  input: { width: '100%', height: 42, borderColor: '#A3AC82', borderWidth: 2, marginTop: 9, textAlign: 'center', fontSize: 18, fontWeight: '800', color: '#344B37', backgroundColor: '#FFFAE9' },
  message: { color: '#58754D', textAlign: 'center', fontSize: 10, marginTop: 6, lineHeight: 14 },
  answerButton: { width: '100%', backgroundColor: '#63834A', borderColor: '#3F613C', borderWidth: 2, minHeight: 43, alignItems: 'center', justifyContent: 'center', marginTop: 9 },
=======
  overlay: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, zIndex: 20, elevation: 20, backgroundColor: 'rgba(36,61,57,0.46)', justifyContent: 'center', alignItems: 'center', paddingHorizontal: 20 },
  card: { width: '100%', maxWidth: 430, alignItems: 'center', borderRadius: 27, borderWidth: 2, borderColor: 'rgba(255,255,255,0.9)', padding: 18, paddingTop: 16, overflow: 'hidden', shadowColor: '#345A4D', shadowOpacity: 0.3, shadowRadius: 20, shadowOffset: { width: 0, height: 8 }, elevation: 12 },
  close: { position: 'absolute', top: 10, right: 11, width: 31, height: 31, borderRadius: 16, backgroundColor: 'rgba(219,232,207,0.9)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.9)', alignItems: 'center', justifyContent: 'center' },
  closeText: { color: '#68756A', fontSize: 14, fontWeight: '800' },
  cornerSparkle: { position: 'absolute', left: 13, top: 10, color: '#D5B75D', fontSize: 13 },
  illustration: { fontSize: 35, textShadowColor: 'rgba(235,192,93,0.42)', textShadowRadius: 9 },
  title: { color: '#344B37', fontSize: 18, fontWeight: '900', textAlign: 'center', marginTop: 3 },
  description: { color: '#71806C', fontSize: 11, textAlign: 'center', marginTop: 4, lineHeight: 16 },
  questionBox: { width: '100%', backgroundColor: 'rgba(255,255,244,0.83)', borderColor: 'rgba(143,184,125,0.55)', borderWidth: 1, borderRadius: 18, paddingVertical: 9, paddingHorizontal: 12, alignItems: 'center', marginTop: 11, shadowColor: '#AACB94', shadowOpacity: 0.18, shadowRadius: 8, shadowOffset: { width: 0, height: 3 }, elevation: 2 },
  question: { color: '#3C6944', fontSize: 19, fontWeight: '900', lineHeight: 25, textAlign: 'center' },
  input: { width: '100%', height: 42, borderColor: 'rgba(127,168,113,0.5)', backgroundColor: 'rgba(255,255,255,0.88)', borderWidth: 1.5, borderRadius: 15, marginTop: 9, textAlign: 'center', fontSize: 18, fontWeight: '800', color: '#344B37' },
  message: { color: '#6A855D', textAlign: 'center', fontSize: 10, marginTop: 6, lineHeight: 14 },
  answerButton: { width: '100%', backgroundColor: '#4C9B66', borderColor: 'rgba(255,255,255,0.55)', borderWidth: 1, borderRadius: 17, minHeight: 43, alignItems: 'center', justifyContent: 'center', marginTop: 9, shadowColor: '#376E49', shadowOpacity: 0.22, shadowRadius: 8, shadowOffset: { width: 0, height: 4 }, elevation: 4 },
>>>>>>> Stashed changes
  answerButtonText: { color: '#FFFFFF', fontSize: 13, fontWeight: '900' },
  category: { color: '#9AA194', fontSize: 9, marginTop: 8 },
});
