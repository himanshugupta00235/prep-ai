import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  FlatList,
} from "react-native";
import { flashcards, type Flashcard } from "./data/flashcards";

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>PrepAI – Flashcards</Text>
      <Text style={styles.subtitle}>Tap a card to reveal the answer</Text>
      <FlatList
        data={flashcards}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => <FlashcardItem card={item} />}
      />
      <StatusBar style="light" />
    </SafeAreaView>
  );
}

function FlashcardItem({ card }: { card: Flashcard }) {
  const [revealed, setRevealed] = useState(false);

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.8}
      onPress={() => setRevealed((prev) => !prev)}
    >
      <Text style={styles.topic}>{card.topic}</Text>
      <Text style={styles.question}>{card.question}</Text>
      {revealed && <Text style={styles.answer}>{card.answer}</Text>}
      {!revealed && <Text style={styles.hint}>Tap to reveal</Text>}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
  },
  header: {
    fontSize: 28,
    fontWeight: "700",
    color: "#f8fafc",
    textAlign: "center",
    marginTop: 24,
  },
  subtitle: {
    fontSize: 14,
    color: "#94a3b8",
    textAlign: "center",
    marginBottom: 16,
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  card: {
    backgroundColor: "#1e293b",
    borderRadius: 12,
    padding: 20,
    marginBottom: 14,
  },
  topic: {
    fontSize: 12,
    fontWeight: "600",
    color: "#38bdf8",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 6,
  },
  question: {
    fontSize: 17,
    fontWeight: "600",
    color: "#f1f5f9",
    marginBottom: 10,
  },
  answer: {
    fontSize: 15,
    color: "#cbd5e1",
    lineHeight: 22,
  },
  hint: {
    fontSize: 13,
    color: "#64748b",
    fontStyle: "italic",
  },
});

