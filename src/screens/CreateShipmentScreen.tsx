import { Alert } from 'react-native';

import { ShipmentForm } from '../components/ShipmentForm';
import { flagUrlFor } from '../data/countries';
import { useCreateShipment } from '../hooks/useShipments';
import type { ShipmentFormValues } from '../schemas/shipment.schema';
import type { ShipmentsStackScreenProps } from '../types/navigation';

export function CreateShipmentScreen({ navigation }: ShipmentsStackScreenProps<'ShipmentCreate'>) {
  const createShipment = useCreateShipment();

  const handleSubmit = (values: ShipmentFormValues) => {
    createShipment.mutate(
      { ...values, originFlagUrl: flagUrlFor(values.originCountry) },
      {
        onSuccess: () => navigation.goBack(),
        onError: () => Alert.alert('Error', 'No se pudo crear el envío. Intenta de nuevo.'),
      },
    );
  };

  return (
    <ShipmentForm
      submitLabel="Crear envío"
      isSubmitting={createShipment.isPending}
      onSubmit={handleSubmit}
    />
  );
}
