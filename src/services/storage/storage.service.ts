import AsyncStorage from "@react-native-async-storage/async-storage";
import { StorageKey } from "./storage.keys";

export class StorageService {
  // CREATE / UPDATE (SET)
  static async set<T>(key: StorageKey, value: T): Promise<void> {
    try {
      const jsonValue = JSON.stringify(value);
      await AsyncStorage.setItem(key, jsonValue);
    } catch (error) {
      console.error(`AsyncStorage SET error [${key}]`, error);
      throw error;
    }
  }

  // READ (GET)
  static async get<T>(key: StorageKey): Promise<T | null> {
    try {
      const jsonValue = await AsyncStorage.getItem(key);
      return jsonValue != null ? (JSON.parse(jsonValue) as T) : null;
    } catch (error) {
      console.error(`AsyncStorage GET error [${key}]`, error);
      throw error;
    }
  }

  // DELETE (REMOVE)
  static async remove(key: StorageKey): Promise<void> {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.error(`AsyncStorage REMOVE error [${key}]`, error);
      throw error;
    }
  }

  // CLEAR ALL (DANGEROUS)
  static async clear(): Promise<void> {
    try {
      await AsyncStorage.clear();
    } catch (error) {
      console.error("AsyncStorage CLEAR error", error);
      throw error;
    }
  }

  // CHECK EXISTENCE
  static async exists(key: StorageKey): Promise<boolean> {
    const value = await AsyncStorage.getItem(key);
    return value !== null;
  }

  // add item
  static async addItem<T extends { id: string }>(
    key: StorageKey,
    item: T
  ): Promise<void> {
    const list = (await this.get<T[]>(key)) || [];
    list.push(item);
    await this.set(key, list);
  }

  static async updateItem<T extends { id: string }>(
    key: StorageKey,
    updatedItem: T
  ): Promise<void> {
    const list = (await this.get<T[]>(key)) || [];

    const updatedList = list.map((item) =>
      item.id === updatedItem.id ? updatedItem : item
    );

    await this.set(key, updatedList);
  }

  static async deleteItem<T extends { id: string }>(
    key: StorageKey,
    id: string
  ): Promise<void> {
    const list = (await this.get<T[]>(key)) || [];
    const filteredList = list.filter((item) => item.id !== id);
    await this.set(key, filteredList);
  }
}
