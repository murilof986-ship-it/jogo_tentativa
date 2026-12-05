import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { generateMathQuestion } from '@/utils/mathGenerator';

type MathModalProps = {
  level: number;
  cost: number;
  canAfford: boolean;
  onClose: () => void;
  onCorrect: () => void;
};

export function MathModal({
  level,
  cost,
  canAfford,
  onClose,
  onCorrect,
}: MathModalProps) {
  const [question, setQuestion] = useState(() => generateMathQuestion(level));
  const [answer, setAnswer] = useState('');
  const [message, setMessage] = useState('');

  const checkAnswer = () => {
    if (!canAfford) {
      setMessage('Venda algumas cenouras para juntar moedinhas primeiro! 🪙');
      return;
    }
    if (answer.trim() === '' || !Number.isFinite(Number(answer))) {
      setMessage('Digite sua resposta para tentarmos juntos 😊');
      return;
    }
    if (Number(answer) === question.answer) {
      onCorrect();
      return;
    }
    setMessage('Quase! Vamos tentar outra continha 😊');
    setQuestion(generateMathQuestion(level));
    setAnswer('');
  };

  return (
    <Modal animationType="fade" transparent visible onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <Pressable accessibilityRole="button" accessibilityLabel="Fechar" onPress={onClose} style={styles.close}>
            <Text style={styles.closeText}>✕</Text>
          </Pressable>
          <Text style={styles.illustration}>🥕</Text>
          <Text style={styles.title}>Uma continha para a horta!</Text>
          <Text style={styles.description}>Resolva para ganhar um pacotinho com 5 sementes.</Text>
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
          <Text style={styles.price}>Pacote de sementes · {cost} 🪙</Text>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(35,51,37,0.52)', justifyContent: 'center', paddingHorizontal: 22 },
  card: { alignItems: 'center', backgroundColor: '#FFFEF8', borderRadius: 26, padding: 22, paddingTop: 25 },
  close: { position: 'absolute', top: 13, right: 14, width: 32, height: 32, borderRadius: 16, backgroundColor: '#F0F3EA', alignItems: 'center', justifyContent: 'center' },
  closeText: { color: '#68756A', fontSize: 15, fontWeight: '800' },
  illustration: { fontSize: 43 },
  title: { color: '#344B37', fontSize: 19, fontWeight: '900', textAlign: 'center', marginTop: 7 },
  description: { color: '#7C8779', fontSize: 12, textAlign: 'center', marginTop: 6, lineHeight: 18 },
  questionBox: { width: '100%', backgroundColor: '#F0F6E8', borderRadius: 18, paddingVertical: 12, paddingHorizontal: 15, alignItems: 'center', marginTop: 17 },
  question: { color: '#3C6944', fontSize: 18, fontWeight: '900', lineHeight: 25, textAlign: 'center' },
  input: { width: '100%', height: 49, borderColor: '#DDE6D7', borderWidth: 2, borderRadius: 15, marginTop: 12, textAlign: 'center', fontSize: 19, fontWeight: '800', color: '#344B37' },
  message: { color: '#6A855D', textAlign: 'center', fontSize: 11, marginTop: 9, lineHeight: 16 },
  answerButton: { width: '100%', backgroundColor: '#39894F', borderRadius: 15, minHeight: 48, alignItems: 'center', justifyContent: 'center', marginTop: 13 },
  answerButtonText: { color: '#FFFFFF', fontSize: 14, fontWeight: '900' },
  price: { color: '#9AA194', fontSize: 10, marginTop: 12 },
});
