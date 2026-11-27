import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { COLORS, SPACING } from '../theme/colors';
import type { Shipment } from '../types/shipment';
import { StatusBadge } from './StatusBadge';
import { WatchStar } from './WatchStar';

interface ShipmentCardProps {
  shipment: Shipment;
  watched: boolean;
  compact?: boolean;
  onPress: () => void;
  onToggleWatch: () => void;
}

export function ShipmentCard({
  shipment,
  watched,
  compact = false,
  onPress,
  onToggleWatch,
}: ShipmentCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        compact && styles.cardCompact,
        pressed && styles.cardPressed,
      ]}
    >
      <View style={[styles.header, compact && styles.headerCompact]}>
        <Image source={{ uri: shipment.originFlagUrl }} style={styles.flag} />
        <View style={styles.headerText}>
          <Text style={styles.reference}>{shipment.reference}</Text>
          {!compact && <Text style={styles.supplier}>{shipment.supplier}</Text>}
        </View>
        <StatusBadge status={shipment.status} />
        <WatchStar watched={watched} onPress={onToggleWatch} />
      </View>

      {!compact && (
        <Text style={styles.product}>
          {shipment.quantity} × {shipment.product}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.md,
    marginBottom: SPACING.md,
  },
  cardCompact: {
    padding: SPACING.sm + 2,
    marginBottom: SPACING.sm,
  },
  cardPressed: {
    opacity: 0.8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  headerCompact: {
    marginBottom: 0,
  },
  flag: {
    width: 40,
    height: 28,
    borderRadius: 4,
    marginRight: SPACING.md,
  },
  headerText: {
    flex: 1,
    marginRight: SPACING.sm,
  },
  reference: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  supplier: {
    color: COLORS.textSecondary,
    fontSize: 13,
  },
  product: {
    color: COLORS.textPrimary,
    fontSize: 15,
  },
});