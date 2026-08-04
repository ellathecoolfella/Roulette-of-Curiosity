import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  SafeAreaView,
  RefreshControl,
} from "react-native";

const CARD_COLORS = [
  "#F94144",
  "#F3722C",
  "#F9C74F",
  "#90BE6D",
  "#43AA8B",
  "#577590",
  "#277DA1",
  "#9C6ADE",
];

export default function CategoryScreen({
  questions,
  source,
  onRefresh,
  onSelectCategory,
}) {
  const categories = Object.keys(questions);
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = useCallback(async () => {
    if (!onRefresh) return;
    setRefreshing(true);
    await onRefresh();
    setRefreshing(false);
  }, [onRefresh]);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Question Wheel</Text>
        <Text style={styles.subtitle}>Pick a category, then spin</Text>
        {source === "bundled" && (
          <Text style={styles.sourceNote}>
            Showing the built-in question set · pull down to check for
            updates
          </Text>
        )}
      </View>
      <FlatList
        data={categories}
        keyExtractor={(item) => item}
        numColumns={1}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor="#F9C74F"
          />
        }
        renderItem={({ item, index }) => (
          <TouchableOpacity
            style={[
              styles.card,
              { backgroundColor: CARD_COLORS[index % CARD_COLORS.length] },
            ]}
            activeOpacity={0.8}
            onPress={() => onSelectCategory(item)}
          >
            <Text style={styles.cardText}>{item}</Text>
            <Text style={styles.cardCount}>
              {questions[item].length} questions
            </Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#1B1B2F",
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  subtitle: {
    fontSize: 14,
    color: "#B8B8D1",
    marginTop: 4,
  },
  sourceNote: {
    fontSize: 12,
    color: "#8A8AAE",
    marginTop: 8,
    fontStyle: "italic",
  },
  list: {
    padding: 16,
    paddingBottom: 32,
  },
  card: {
    borderRadius: 16,
    paddingVertical: 20,
    paddingHorizontal: 20,
    marginBottom: 14,
  },
  cardText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1B1B2F",
  },
  cardCount: {
    fontSize: 13,
    color: "#1B1B2F",
    opacity: 0.7,
    marginTop: 4,
  },
});
