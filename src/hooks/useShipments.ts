import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import {
  createShipment,
  deleteShipment,
  getShipment,
  getShipments,
  updateShipment,
} from '../api/shipmentsApi';
import type { NewShipment } from '../api/shipmentsApi';

export const shipmentKeys = {
  all: ['shipments'] as const,
  detail: (id: string) => ['shipments', id] as const,
};

export function useShipments() {
  return useQuery({
    queryKey: shipmentKeys.all,
    queryFn: getShipments,
  });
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