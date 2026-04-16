import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Share,
  StyleSheet,
  Alert,
} from "react-native";
import { getFavorites, removeFavorite } from "../utils/storage";
import { useTheme } from "../utils/theme";

const AuthorQuotesScreen = ({ route, navigation }) => {
  const { theme } = useTheme();
  const { author } = route.params;
  const [quotes, setQuotes] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadQuotesByAuthor();
  }, []);

  const loadQuotesByAuthor = async () => {
    try {
      setRefreshing(true);
      const fav = await getFavorites();
      const authorQuotes = fav.filter((q) => q.author === author);
      setQuotes(authorQuotes);
      setRefreshing(false);
    } catch (error) {
      console.error("Error loading quotes:", error);
      setRefreshing(false);
    }
  };

  const handleRemove = (quoteId) => {
    Alert.alert(
      "Remove Favorite",
      "Are you sure you want to remove this quote from favorites?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Remove",
          style: "destructive",
          onPress: async () => {
            try {
              await removeFavorite(quoteId);
              loadQuotesByAuthor();
            } catch (error) {
              console.error("Error removing favorite:", error);
            }
          },
        },
      ],
    );
  };

  const handleShare = async (quote) => {
    try {
      await Share.share({
        message: `"${quote.text}" — ${quote.author}`,
        title: "Share Quote",
      });
    } catch (error) {
      console.error("Error sharing:", error);
    }
  };

  const renderQuoteItem = ({ item }) => (
    <View style={[styles.quoteCard, { backgroundColor: theme.colors.surface }]}>
      <Text style={[styles.quoteText, { color: theme.colors.text }]}>
        "{item.text}"
      </Text>
      <View
        style={[
          styles.actionContainer,
          { borderTopColor: theme.colors.border },
        ]}
      >
        <TouchableOpacity
          style={[
            styles.actionButton,
            { backgroundColor: theme.colors.surfaceLight },
          ]}
          onPress={() => handleShare(item)}
        >
          <Text style={[styles.actionButtonText, { color: theme.colors.text }]}>
            📤 Share
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.actionButton,
            styles.removeButton,
            {
              backgroundColor: theme.isDark ? "#2c1a1a" : "#ffebee",
            },
          ]}
          onPress={() => handleRemove(item.id)}
        >
          <Text
            style={[styles.removeButtonText, { color: theme.colors.primary }]}
          >
            🗑 Remove
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>📝</Text>
      <Text style={[styles.emptyText, { color: theme.colors.text }]}>
        No quotes from this author
      </Text>
    </View>
  );

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <FlatList
        data={quotes}
        renderItem={renderQuoteItem}
        keyExtractor={(item) => item.id.toString()}
        onRefresh={loadQuotesByAuthor}
        refreshing={refreshing}
        ListEmptyComponent={renderEmptyState}
        contentContainerStyle={quotes.length === 0 && styles.emptyListContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  quoteCard: {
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
  quoteText: {
    fontSize: 16,
    fontWeight: "600",
    lineHeight: 24,
    marginBottom: 12,
  },
  actionContainer: {
    flexDirection: "row",
    gap: 8,
    paddingTop: 12,
    borderTopWidth: 1,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    alignItems: "center",
  },
  actionButtonText: {
    fontSize: 13,
    fontWeight: "500",
  },
  removeButton: {
    backgroundColor: "#ffebee",
  },
  removeButtonText: {
    fontWeight: "500",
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
});

export default AuthorQuotesScreen;
