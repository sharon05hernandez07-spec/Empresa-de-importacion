import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

import { ActionButton } from '../components/ActionButton';
import { DetailRow } from '../components/DetailRow';
import { ErrorState } from '../components/ErrorState';
import { LoadingState } from '../components/LoadingState';
import { StatusBadge } from '../components/StatusBadge';
import { useShipment } from '../hooks/useShipments';
import { useWatchlistStore } from '../store/watchlistStore';
import { COLORS, SPACING } from '../theme/colors';
import { TYPOGRAPHY } from '../theme/typography';
import type { ShipmentsStackScreenProps } from '../types/navigation';

export function ShipmentDetailScreen({ route, navigation }: ShipmentsStackScreenProps<'ShipmentDetail'>) {
  const { shipmentId } = route.params;
  const { data: shipment, isPending, isError, refetch } = useShipment(shipmentId);

  const watched = useWatchlistStore((state) => state.watchedIds.includes(shipmentId));
  const toggleWatch = useWatchlistStore((state) => state.toggleWatch);

  if (isPending) {
    return (
      <View style={styles.container}>
        <LoadingState />
      </View>
    );
  }

  if (isError || !shipment) {
    return (
      <View style={styles.container}>
        <ErrorState message="No se pudo cargar el envío." onRetry={() => refetch()} />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Image source={{ uri: shipment.originFlagUrl }} style={styles.flag} />
        <View style={styles.headerText}>
          <Text style={styles.reference}>{shipment.reference}</Text>
          <Text style={styles.supplier}>{shipment.supplier}</Text>
        </View>
        <StatusBadge status={shipment.status} />
      </View>

      <DetailRow label="Producto" value={shipment.product} />
      <DetailRow label="Cantidad" value={String(shipment.quantity)} />
      <DetailRow label="Origen" value={shipment.originCountry} />
      <DetailRow label="Puerto destino" value={shipment.destinationPort} />
      <DetailRow label="ETA" value={shipment.eta} />

      <View style={styles.action}>
        <ActionButton
          label="Editar envío"
          onPress={() => navigation.navigate('ShipmentEdit', { shipmentId: shipment.id })}
        />
      </View>
      <View style={styles.secondaryAction}>
        <ActionButton
          label={watched ? 'Dejar de seguir' : 'Seguir envío'}
          variant={watched ? 'secondary' : 'primary'}
          onPress={() => toggleWatch(shipment.id)}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: SPACING.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  flag: {
    width: 48,
    height: 34,
    borderRadius: 4,
    marginRight: SPACING.md,
  },
  headerText: {
    flex: 1,
    marginRight: SPACING.sm,
  },
  reference: {
    color: COLORS.textPrimary,
    ...TYPOGRAPHY.heading,
  },
  supplier: {
    color: COLORS.textSecondary,
    ...TYPOGRAPHY.caption,
  },
  action: {
    marginTop: SPACING.lg,
  },
  secondaryAction: {
    marginTop: SPACING.sm,
  },
});