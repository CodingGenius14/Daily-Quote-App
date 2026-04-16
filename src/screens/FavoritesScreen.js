import React, { useState } from "react";
import { useFocusEffect } from "@react-navigation/native";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from "react-native";
import { getFavorites } from "../utils/storage";
import { useTheme } from "../utils/theme";

const FavoritesScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const [authors, setAuthors] = useState([]);
  const [filteredAuthors, setFilteredAuthors] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useFocusEffect(
    React.useCallback(() => {
      loadAuthors();
    }, []),
  );

  const loadAuthors = async () => {
    try {
      setRefreshing(true);
      const fav = await getFavorites();

      // Group quotes by author and count them
      const authorMap = {};
      fav.forEach((quote) => {
        if (!authorMap[quote.author]) {
          authorMap[quote.author] = 0;
        }
        authorMap[quote.author]++;
      });

      // Convert to array format
      const authorsList = Object.keys(authorMap)
        .map((author) => ({
          author,
          count: authorMap[author],
        }))
        .sort((a, b) => a.author.localeCompare(b.author));

      setAuthors(authorsList);
      filterAuthors(authorsList, searchQuery);
      setRefreshing(false);
    } catch (error) {
      console.error("Error loading authors:", error);
      setRefreshing(false);
    }
  };

  const filterAuthors = (authorList, query) => {
    if (!query.trim()) {
      setFilteredAuthors(authorList);
      return;
    }

    const filtered = authorList.filter((item) =>
      item.author.toLowerCase().includes(query.toLowerCase()),
    );
    setFilteredAuthors(filtered);
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    filterAuthors(authors, query);
  };

  const renderAuthorFolder = ({ item }) => (
    <TouchableOpacity
      style={[styles.authorCard, { backgroundColor: theme.colors.surface }]}
      onPress={() =>
        navigation.navigate("AuthorQuotes", { author: item.author })
      }
    >
      <View style={styles.authorContent}>
        <Text style={styles.folderIcon}>📁</Text>
        <View style={styles.authorInfo}>
          <Text style={[styles.authorName, { color: theme.colors.text }]}>
            {item.author}
          </Text>
          <Text
            style={[styles.quoteCount, { color: theme.colors.textSecondary }]}
          >
            {item.count} {item.count === 1 ? "quote" : "quotes"}
          </Text>
        </View>
        <Text style={styles.chevron}>›</Text>
      </View>
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>⭐</Text>
      <Text style={[styles.emptyText, { color: theme.colors.text }]}>
        No favorite quotes yet
      </Text>
      <Text
        style={[styles.emptySubtext, { color: theme.colors.textSecondary }]}
      >
        Add quotes from the home screen
      </Text>
    </View>
  );

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <TextInput
        style={[
          styles.searchInput,
          {
            backgroundColor: theme.colors.surface,
            color: theme.colors.text,
            borderColor: theme.colors.border,
          },
        ]}
        placeholder="Search authors..."
        placeholderTextColor={theme.colors.textSecondary}
        value={searchQuery}
        onChangeText={handleSearch}
      />
      <FlatList
        data={filteredAuthors}
        renderItem={renderAuthorFolder}
        keyExtractor={(item) => item.author}
        onRefresh={loadAuthors}
        refreshing={refreshing}
        ListEmptyComponent={renderEmptyState}
        contentContainerStyle={
          filteredAuthors.length === 0 && styles.emptyListContainer
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchInput: {
    marginHorizontal: 16,
    marginVertical: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    fontSize: 14,
  },
  authorCard: {
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  authorContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  folderIcon: {
    fontSize: 32,
    marginRight: 4,
  },
  authorInfo: {
    flex: 1,
  },
  authorName: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  quoteCount: {
    fontSize: 13,
  },
  chevron: {
    fontSize: 28,
    fontWeight: "300",
    color: "#999",
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
  },
  emptyListContainer: {
    flexGrow: 1,
  },
  emptyIcon: {
    fontSize: 60,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
  },
});

export default FavoritesScreen;
