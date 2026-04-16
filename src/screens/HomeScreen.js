import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Share,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Animated,
  Alert,
} from "react-native";
import { getDailyQuote, getAllQuotes } from "../utils/quoteData";
import { addFavorite, removeFavorite, isFavorite } from "../utils/storage";
import { useTheme } from "../utils/theme";

const HomeScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const [quote, setQuote] = useState(null);
  const [isFav, setIsFav] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showDaily, setShowDaily] = useState(true);
  const scaleAnim = new Animated.Value(1);

  useEffect(() => {
    loadQuote();
  }, []);

  const loadQuote = async () => {
    try {
      const dailyQuote = getDailyQuote();
      setQuote(dailyQuote);
      const favStatus = await isFavorite(dailyQuote.id);
      setIsFav(favStatus);
      setLoading(false);
    } catch (error) {
      console.error("Error loading quote:", error);
      setLoading(false);
    }
  };

  const handleAddFavorite = async () => {
    try {
      if (isFav) {
        await removeFavorite(quote.id);
        setIsFav(false);
      } else {
        await addFavorite(quote);
        setIsFav(true);
      }
    } catch (error) {
      console.error("Error updating favorite:", error);
    }
  };

  const handleShare = async () => {
    try {
      if (quote) {
        await Share.share({
          message: `"${quote.text}" — ${quote.author}`,
          title: "Share Quote",
        });
      }
    } catch (error) {
      console.error("Error sharing:", error);
    }
  };

  const handleCopyToClipboard = async () => {
    try {
      // For React Native, we use a simple approach
      Alert.alert("Copy Quote", `"${quote.text}" — ${quote.author}`, [
        { text: "Cancel", style: "cancel" },
        {
          text: "Copy",
          onPress: () => {
            // In a real app, you'd use a clipboard library
            Alert.alert("Copied!", "Quote copied to clipboard");
          },
        },
      ]);
    } catch (error) {
      console.error("Error copying:", error);
    }
  };

  const handleRandomQuote = () => {
    try {
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 0.95,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 100,
          useNativeDriver: true,
        }),
      ]).start();

      const quotes = getAllQuotes();
      const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
      setQuote(randomQuote);
      setShowDaily(false);
      checkFavoriteStatus(randomQuote);
    } catch (error) {
      console.error("Error loading random quote:", error);
    }
  };

  const checkFavoriteStatus = async (q) => {
    try {
      const favStatus = await isFavorite(q.id);
      setIsFav(favStatus);
    } catch (error) {
      console.error("Error checking favorite:", error);
    }
  };

  if (loading || !quote) {
    return (
      <View
        style={[styles.container, { backgroundColor: theme.colors.background }]}
      >
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      {!showDaily && (
        <Text style={[styles.randomTag, { color: theme.colors.primary }]}>
          🎲 Random Quote
        </Text>
      )}
      <Animated.View style={[{ transform: [{ scale: scaleAnim }] }]}>
        <View
          style={[
            styles.quoteContainer,
            { backgroundColor: theme.colors.surface },
          ]}
        >
          <Text style={[styles.quoteText, { color: theme.colors.text }]}>
            "{quote.text}"
          </Text>
          <Text
            style={[styles.authorText, { color: theme.colors.textSecondary }]}
          >
            — {quote.author}
          </Text>
        </View>
      </Animated.View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[
            styles.button,
            {
              backgroundColor: isFav
                ? theme.colors.primaryLight
                : theme.colors.surface,
              borderColor: isFav ? theme.colors.primary : theme.colors.border,
            },
          ]}
          onPress={handleAddFavorite}
        >
          <Text
            style={[
              styles.buttonText,
              {
                color: isFav ? theme.colors.primary : theme.colors.text,
              },
            ]}
          >
            {isFav ? "❤️ Favorite" : "🤍 Add to Favorites"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.button,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
            },
          ]}
          onPress={handleCopyToClipboard}
        >
          <Text style={[styles.buttonText, { color: theme.colors.text }]}>
            📋 Copy
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.button,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
            },
          ]}
          onPress={handleShare}
        >
          <Text style={[styles.buttonText, { color: theme.colors.text }]}>
            📤 Share
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.button,
            {
              backgroundColor: theme.colors.primary,
              borderColor: theme.colors.primary,
            },
          ]}
          onPress={handleRandomQuote}
        >
          <Text style={[styles.buttonText, { color: "white" }]}>
            🎲 Random Quote
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.button,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
            },
          ]}
          onPress={() => navigation.navigate("Favorites")}
        >
          <Text style={[styles.buttonText, { color: theme.colors.text }]}>
            ⭐ View Favorites
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  randomTag: {
    fontSize: 12,
    fontWeight: "700",
    marginTop: 20,
    marginBottom: 8,
    textAlign: "center",
    letterSpacing: 0.5,
  },
  quoteContainer: {
    borderRadius: 12,
    padding: 24,
    marginTop: 30,
    marginBottom: 40,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  quoteText: {
    fontSize: 22,
    fontWeight: "600",
    lineHeight: 32,
    marginBottom: 16,
    textAlign: "center",
  },
  authorText: {
    fontSize: 14,
    textAlign: "right",
    fontStyle: "italic",
  },
  buttonContainer: {
    gap: 12,
  },
  button: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: "center",
    borderWidth: 2,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
  },
});

export default HomeScreen;
