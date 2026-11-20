import type { Shipment } from '../types/shipment';
import { apiClient } from './client';

export type NewShipment = Omit<Shipment, 'id'>;

export async function getShipments(): Promise<Shipment[]> {
  const response = await apiClient.get<Shipment[]>('/shipments');
  return response.data;
}

export async function getShipment(id: string): Promise<Shipment> {
  const response = await apiClient.get<Shipment>(`/shipments/${id}`);
  return response.data;
}

export async function createShipment(data: NewShipment): Promise<Shipment> {
  const response = await apiClient.post<Shipment>('/shipments', data);
  return response.data;
}

export async function updateShipment(
  id: string,
  data: Partial<NewShipment>,
): Promise<Shipment> {
  const response = await apiClient.patch<Shipment>(`/shipments/${id}`, data);
  return response.data;
}

export async function deleteShipment(id: string): Promise<void> {
  await apiClient.delete(`/shipments/${id}`);
}