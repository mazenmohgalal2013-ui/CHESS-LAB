import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';

export const preferences = {
  async get<T>(key: string, fallback: T): Promise<T> {
    const value = await AsyncStorage.getItem(`chesslab:${key}`);
    return value ? JSON.parse(value) as T : fallback;
  },
  async set<T>(key: string, value: T) {
    await AsyncStorage.setItem(`chesslab:${key}`, JSON.stringify(value));
  },
};

export const credentials = {
  async getToken() {
    return SecureStore.getItemAsync('chesslab.auth.token');
  },
  async setToken(token: string) {
    await SecureStore.setItemAsync('chesslab.auth.token', token);
  },
  async clearToken() {
    await SecureStore.deleteItemAsync('chesslab.auth.token');
  },
};
