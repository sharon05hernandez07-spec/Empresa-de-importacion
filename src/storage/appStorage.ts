import AsyncStorage from '@react-native-async-storage/async-storage';
import type { StateStorage } from 'zustand/middleware';

// Capa única de almacenamiento para las stores persistentes (Zustand persist).
// Hoy usa AsyncStorage (funciona en Expo Go). Si algún día usas un build nativo,
// este es el ÚNICO archivo que habría que cambiar por MMKV.
export const appStorage: StateStorage = {
  getItem: (name) => AsyncStorage.getItem(name),
  setItem: (name, value) => AsyncStorage.setItem(name, value),
  removeItem: (name) => AsyncStorage.removeItem(name),
};
