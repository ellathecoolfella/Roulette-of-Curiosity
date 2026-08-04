import React, { useState } from "react";
import { StatusBar } from "expo-status-bar";
import { View, ActivityIndicator, StyleSheet } from "react-native";
import CategoryScreen from "./components/CategoryScreen";
import WheelScreen from "./components/WheelScreen";
import { useQuestions } from "./hooks/useQuestions";

export default function App() {
  const [category, setCategory] = useState(null);
  const { questions, source, loading, refresh } = useQuestions();

  if (loading) {
    return (
      <View style={styles.loading}>
        <StatusBar style="light" />
        <ActivityIndicator size="large" color="#F9C74F" />
      </View>
    );
  }

  return (
    <>
      <StatusBar style="light" />
      {category ? (
        <WheelScreen
          category={category}
          questions={questions}
          onBack={() => setCategory(null)}
        />
      ) : (
        <CategoryScreen
          questions={questions}
          source={source}
          onRefresh={refresh}
          onSelectCategory={setCategory}
        />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    backgroundColor: "#1B1B2F",
    alignItems: "center",
    justifyContent: "center",
  },
});
