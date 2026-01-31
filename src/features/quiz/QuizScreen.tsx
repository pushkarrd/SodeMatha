import React, { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

const QUESTIONS = [
  { id: 1, question: 'Who is the founder of Sode Matha?', options: ['Sri Vadiraja Tirtha', 'Sri Madhvacharya', 'Sri Raghavendra Swami'], answer: 0 },
  { id: 2, question: 'Where is the main branch of Sode Matha?', options: ['Udupi', 'Sode', 'Bangalore'], answer: 1 },
];

export default function QuizScreen() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (idx: number) => {
    if (idx === QUESTIONS[current].answer) setScore(score + 1);
    if (current + 1 < QUESTIONS.length) setCurrent(current + 1);
    else setShowResult(true);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Youth Quiz</Text>
      {showResult ? (
        <Text style={styles.result}>Your Score: {score} / {QUESTIONS.length}</Text>
      ) : (
        <View>
          <Text style={styles.question}>{QUESTIONS[current].question}</Text>
          {QUESTIONS[current].options.map((opt, idx) => (
            <Button key={idx} title={opt} onPress={() => handleAnswer(idx)} />
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f8f8f8' },
  header: { fontSize: 20, fontWeight: 'bold', marginVertical: 12, color: '#b71c1c', alignSelf: 'center' },
  question: { fontSize: 16, marginVertical: 16, color: '#333' },
  result: { fontSize: 18, color: 'green', alignSelf: 'center', marginTop: 24 },
});
