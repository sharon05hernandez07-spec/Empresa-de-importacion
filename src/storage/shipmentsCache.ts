import AsyncStorage from '@react-native-async-storage/async-storage';

import type { Shipment } from '../types/shipment';

const CACHE_KEY = '@shipments_cache';

interface ShipmentsCache {
  savedAt: string;
  items: Shipment[];
}

export async function saveShipmentsCache(items: Shipment[]): Promise<void> {
  const payload: ShipmentsCache = { savedAt: new Date().toISOString(), items };
  await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(payload));
}

export async function loadShipmentsCache(): Promise<ShipmentsCache | null> {
  try {
    const raw = await AsyncStorage.getItem(CACHE_KEY);
    if (!raw) {
      return null;
    }
    const parsed = JSON.parse(raw) as ShipmentsCache;
    return Array.isArray(parsed.items) ? parsed : null;
  } catch {
    // Caché corrupta: se ignora y se trata como "sin caché".
    return null;
  }
}

export async function clearShipmentsCache(): Promise<void> {
  await AsyncStorage.removeItem(CACHE_KEY);
}
