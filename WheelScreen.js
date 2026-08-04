import React, { useRef, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from "react-native";
import Wheel from "./Wheel";
import { drawQuestion } from "../utils/questionPool";

export default function WheelScreen({ category, questions, onBack }) {
  const wheelRef = useRef(null);
  const [spinning, setSpinning] = useState(false);
  const [question, setQuestion] = useState(null);

  const handleSpin = () => {
    if (spinning) return;
    setSpinning(true);
    setQuestion(null);
    wheelRef.current?.spin(() => {
      const picked = drawQuestion(category, questions[category]);
      setQuestion(picked);
      setSpinning(false);
    });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backText}>‹ Categories</Text>
        </TouchableOpacity>

        <Text style={styles.category}>{category}</Text>

        <Wheel ref={wheelRef} />

        <TouchableOpacity
          style={[styles.spinButton, spinning && styles.spinButtonDisabled]}
          onPress={handleSpin}
          disabled={spinning}
        >
          <Text style={styles.spinButtonText}>
            {spinning ? "Spinning…" : question ? "Spin Again" : "Spin"}
          </Text>
        </TouchableOpacity>

        {question && !spinning && (
          <View style={styles.card}>
            <Text style={styles.questionText}>{question}</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#1B1B2F",
  },
  scroll: {
    alignItems: "center",
    paddingHorizontal: 24,
    paddingBottom: 48,
  },
  backButton: {
    alignSelf: "flex-start",
    paddingVertical: 16,
  },
  backText: {
    color: "#B8B8D1",
    fontSize: 16,
  },
  category: {
    fontSize: 22,
    fontWeight: "800",
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 8,
  },
  spinButton: {
    backgroundColor: "#F9C74F",
    paddingVertical: 16,
    paddingHorizontal: 48,
    borderRadius: 999,
    marginTop: 8,
  },
  spinButtonDisabled: {
    opacity: 0.6,
  },
  spinButtonText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1B1B2F",
  },
  card: {
    marginTop: 32,
    backgroundColor: "#2E1A47",
    borderRadius: 16,
    padding: 24,
    width: "100%",
  },
  questionText: {
    fontSize: 20,
    lineHeight: 28,
    color: "#FFFFFF",
    textAlign: "center",
    fontWeight: "600",
  },
});
