import AsyncStorage from "@react-native-async-storage/async-storage";

const FAVORITES_KEY = "@daily_quotes_favorites";

// Get all favorite quotes
export async function getFavorites() {
  try {
    const data = await AsyncStorage.getItem(FAVORITES_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Error getting favorites:", error);
    return [];
  }
}

// Add a quote to favorites
export async function addFavorite(quote) {
  try {
    const favorites = await getFavorites();
    const exists = favorites.some((q) => q.id === quote.id);
    if (!exists) {
      favorites.push(quote);
      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    }
    return favorites;
  } catch (error) {
    console.error("Error adding favorite:", error);
    return [];
  }
}

// Remove a quote from favorites
export async function removeFavorite(quoteId) {
  try {
    const favorites = await getFavorites();
    const filtered = favorites.filter((q) => q.id !== quoteId);
    await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(filtered));
    return filtered;
  } catch (error) {
    console.error("Error removing favorite:", error);
    return [];
  }
}

// Check if a quote is in favorites
export async function isFavorite(quoteId) {
  try {
    const favorites = await getFavorites();
    return favorites.some((q) => q.id === quoteId);
  } catch (error) {
    console.error("Error checking favorite:", error);
    return false;
  }
}

// Clear all favorites
export async function clearFavorites() {
  try {
    await AsyncStorage.removeItem(FAVORITES_KEY);
    return [];
  } catch (error) {
    console.error("Error clearing favorites:", error);
    return [];
  }
}
