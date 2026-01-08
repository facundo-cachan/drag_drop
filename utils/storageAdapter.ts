/**
 * Storage Adapter Interface
 * Provides abstraction over localStorage for better testability and error handling
 */
export interface StorageAdapter {
  getItem<T>(key: string): T | null;
  setItem<T>(key: string, value: T): void;
  removeItem(key: string): void;
  clear(): void;
}

/**
 * LocalStorage implementation of StorageAdapter
 * Handles JSON serialization/deserialization and error cases
 */
export class LocalStorageAdapter implements StorageAdapter {
  /**
   * Get an item from localStorage
   * @param key - The key to retrieve
   * @returns The parsed value or null if not found or error
   */
  getItem<T>(key: string): T | null {
    try {
      const item = localStorage.getItem(key);
      if (!item) return null;
      return JSON.parse(item) as T;
    } catch (error) {
      console.error(`Error reading from localStorage key "${key}":`, error);
      return null;
    }
  }

  /**
   * Set an item in localStorage
   * @param key - The key to set
   * @param value - The value to store (will be JSON stringified)
   */
  setItem<T>(key: string, value: T): void {
    try {
      const serialized = JSON.stringify(value);
      localStorage.setItem(key, serialized);
    } catch (error) {
      console.error(`Error writing to localStorage key "${key}":`, error);
    }
  }

  /**
   * Remove an item from localStorage
   * @param key - The key to remove
   */
  removeItem(key: string): void {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error(`Error removing from localStorage key "${key}":`, error);
    }
  }

  /**
   * Clear all items from localStorage
   */
  clear(): void {
    try {
      localStorage.clear();
    } catch (error) {
      console.error("Error clearing localStorage:", error);
    }
  }
}

/**
 * In-memory implementation of StorageAdapter
 * Useful for testing and SSR environments
 */
export class InMemoryStorageAdapter implements StorageAdapter {
  private storage: Map<string, string> = new Map();

  getItem<T>(key: string): T | null {
    try {
      const item = this.storage.get(key);
      if (!item) return null;
      return JSON.parse(item) as T;
    } catch (error) {
      console.error(`Error reading from memory storage key "${key}":`, error);
      return null;
    }
  }

  setItem<T>(key: string, value: T): void {
    try {
      const serialized = JSON.stringify(value);
      this.storage.set(key, serialized);
    } catch (error) {
      console.error(`Error writing to memory storage key "${key}":`, error);
    }
  }

  removeItem(key: string): void {
    this.storage.delete(key);
  }

  clear(): void {
    this.storage.clear();
  }
}

/**
 * Factory function to create the appropriate storage adapter
 * Returns InMemoryStorageAdapter in SSR, LocalStorageAdapter in browser
 */
export const createStorageAdapter = (): StorageAdapter =>
  typeof window === "undefined"
    ? new InMemoryStorageAdapter()
    : new LocalStorageAdapter();

// Default export for convenience
export default createStorageAdapter();
