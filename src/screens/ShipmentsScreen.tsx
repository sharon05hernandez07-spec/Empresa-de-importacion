import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ActionButton } from '../components/ActionButton';
import { EmptyState } from '../components/EmptyState';
import { OfflineBanner } from '../components/OfflineBanner';
import { ErrorState } from '../components/ErrorState';
import { LoadingState } from '../components/LoadingState';
import { ScreenHeader } from '../components/ScreenHeader';
import { SearchInput } from '../components/SearchInput';
import { ShipmentCard } from '../components/ShipmentCard';
import { StatusFilterChips } from '../components/StatusFilterChips';
import { usePreferences } from '../hooks/usePreferences';
import { useShipments, useShipmentsSource } from '../hooks/useShipments';
import { useShipmentFilterStore } from '../store/shipmentFilterStore';
import { useWatchlistStore } from '../store/watchlistStore';
import { COLORS, SPACING } from '../theme/colors';
import type { ShipmentsStackParamList } from '../types/navigation';
import { matchesQuery } from '../utils/search';

type ShipmentsNavigation = NativeStackNavigationProp<ShipmentsStackParamList, 'ShipmentsList'>;

export function ShipmentsScreen() {
  const navigation = useNavigation<ShipmentsNavigation>();
  const [query, setQuery] = useState('');
  const { data, isPending, isError, isRefetching, refetch } = useShipments();
  const sourceInfo = useShipmentsSource();
  const { sortOrder, compactMode, hideDelivered } = usePreferences();

  const statusFilter = useShipmentFilterStore((state) => state.statusFilter);
  const setStatusFilter = useShipmentFilterStore((state) => state.setStatusFilter);
  const watchedIds = useWatchlistStore((state) => state.watchedIds);
  const toggleWatch = useWatchlistStore((state) => state.toggleWatch);

  const shipments = data ?? [];
  const filtered = shipments
    .filter(
    (shipment) =>
      (statusFilter === 'all' || shipment.status === statusFilter) &&
      !(hideDelivered && shipment.status === 'delivered') &&
      matchesQuery(
        query,
        shipment.reference,
        shipment.supplier,
        shipment.product,
        shipment.originCountry,
      ),
    )
    .sort((a, b) => (sortOrder === 'asc' ? a.eta.localeCompare(b.eta) : b.eta.localeCompare(a.eta)));

  let emptyContent = <EmptyState message="No hay envíos que coincidan con tu búsqueda." />;
  if (isPending) {
    emptyContent = <LoadingState />;
  } else if (isError) {
    emptyContent = (
      <ErrorState message="No se pudieron cargar los envíos." onRetry={() => refetch()} />
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScreenHeader
        title="Shipments"
        subtitle={`${filtered.length} de ${shipments.length} envíos`}
      >
        <SearchInput
          value={query}
          onChangeText={setQuery}
          placeholder="Buscar por referencia, proveedor o país"
        />
        <StatusFilterChips value={statusFilter} onChange={setStatusFilter} />
        <View style={styles.newButton}>
          <ActionButton label="Nuevo envío" onPress={() => navigation.navigate('ShipmentCreate')} />
        </View>
      </ScreenHeader>
      {sourceInfo?.source === 'cache' && <OfflineBanner savedAt={sourceInfo.savedAt} />}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ShipmentCard
            shipment={item}
            watched={watchedIds.includes(item.id)}
            compact={compactMode}
            onPress={() => navigation.navigate('ShipmentDetail', { shipmentId: item.id })}
            onToggleWatch={() => toggleWatch(item.id)}
          />
        )}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
        refreshing={isRefetching}
        onRefresh={() => refetch()}
        ListEmptyComponent={emptyContent}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  newButton: {
    marginTop: SPACING.md,
  },
  list: {
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.lg,
  },
});