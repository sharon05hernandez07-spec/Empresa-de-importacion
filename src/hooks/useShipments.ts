import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import {
  createShipment,
  deleteShipment,
  getShipment,
  getShipments,
  updateShipment,
} from '../api/shipmentsApi';
import type { NewShipment } from '../api/shipmentsApi';
import { loadShipmentsCache, saveShipmentsCache } from '../storage/shipmentsCache';
import type { Shipment } from '../types/shipment';

export const shipmentKeys = {
  all: ['shipments'] as const,
  detail: (id: string) => ['shipments', id] as const,
};

export type ShipmentsSource = 'network' | 'cache';

interface ShipmentsResult {
  shipments: Shipment[];
  source: ShipmentsSource;
  savedAt?: string;
}

// Offline-first básico: con red guarda la lista en caché; sin red usa la última guardada.
async function fetchShipmentsWithCache(): Promise<ShipmentsResult> {
  try {
    const shipments = await getShipments();
    await saveShipmentsCache(shipments).catch(() => undefined);
    return { shipments, source: 'network' };
  } catch (error) {
    const cached = await loadShipmentsCache();
    if (cached) {
      return { shipments: cached.items, source: 'cache', savedAt: cached.savedAt };
    }
    throw error;
  }
}

const selectShipments = (result: ShipmentsResult) => result.shipments;
const selectSource = (result: ShipmentsResult) => ({
  source: result.source,
  savedAt: result.savedAt,
});

export function useShipments() {
  return useQuery({
    queryKey: shipmentKeys.all,
    queryFn: fetchShipmentsWithCache,
    select: selectShipments,
  });
}

// Misma query (misma caché de TanStack): solo lee de dónde vinieron los datos.
export function useShipmentsSource() {
  return useQuery({
    queryKey: shipmentKeys.all,
    queryFn: fetchShipmentsWithCache,
    select: selectSource,
  }).data;
}

export function useShipment(id: string) {
  return useQuery({
    queryKey: shipmentKeys.detail(id),
    queryFn: () => getShipment(id),
  });
}

export function useCreateShipment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: NewShipment) => createShipment(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: shipmentKeys.all }),
  });
}

export function useUpdateShipment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<NewShipment> }) =>
      updateShipment(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: shipmentKeys.all }),
  });
}

export function useDeleteShipment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteShipment(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: shipmentKeys.all }),
  });
}