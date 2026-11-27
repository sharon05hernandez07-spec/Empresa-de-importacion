import { useMemo } from 'react';
import { Alert, View } from 'react-native';

import { ErrorState } from '../components/ErrorState';
import { LoadingState } from '../components/LoadingState';
import { ShipmentForm } from '../components/ShipmentForm';
import { flagUrlFor } from '../data/countries';
import type { OriginCountry } from '../data/countries';
import { useShipment, useUpdateShipment } from '../hooks/useShipments';
import type { ShipmentFormInput, ShipmentFormValues } from '../schemas/shipment.schema';
import { COLORS } from '../theme/colors';
import type { ShipmentsStackScreenProps } from '../types/navigation';

export function EditShipmentScreen({
  route,
  navigation,
}: ShipmentsStackScreenProps<'ShipmentEdit'>) {
  const { shipmentId } = route.params;
  const { data: shipment, isPending, isError, refetch } = useShipment(shipmentId);
  const updateShipment = useUpdateShipment();

  // useMemo evita que reset() se dispare en cada render.
  const initialValues = useMemo<ShipmentFormInput | undefined>(
    () =>
      shipment && {
        reference: shipment.reference,
        supplier: shipment.supplier,
        product: shipment.product,
        quantity: String(shipment.quantity),
        originCountry: shipment.originCountry as OriginCountry,
        destinationPort: shipment.destinationPort,
        status: shipment.status,
        eta: shipment.eta,
      },
    [shipment],
  );

  if (isPending) {
    return (
      <View style={{ flex: 1, backgroundColor: COLORS.background }}>
        <LoadingState />
      </View>
    );
  }

  if (isError || !initialValues) {
    return (
      <View style={{ flex: 1, backgroundColor: COLORS.background }}>
        <ErrorState message="No se pudo cargar el envío." onRetry={() => refetch()} />
      </View>
    );
  }

  const handleSubmit = (values: ShipmentFormValues) => {
    updateShipment.mutate(
      {
        id: shipmentId,
        data: { ...values, originFlagUrl: flagUrlFor(values.originCountry) },
      },
      {
        onSuccess: () => navigation.goBack(),
        onError: () => Alert.alert('Error', 'No se pudo guardar el envío. Intenta de nuevo.'),
      },
    );
  };

  return (
    <ShipmentForm
      initialValues={initialValues}
      submitLabel="Guardar cambios"
      isSubmitting={updateShipment.isPending}
      onSubmit={handleSubmit}
    />
  );
}
