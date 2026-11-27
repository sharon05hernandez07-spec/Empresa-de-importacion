import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { useNavigation } from '@react-navigation/native';
import { FlatList, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ActionButton } from '../components/ActionButton';
import { EmptyState } from '../components/EmptyState';
import { ErrorState } from '../components/ErrorState';
import { LoadingState } from '../components/LoadingState';
import { ScreenHeader } from '../components/ScreenHeader';
import { ShipmentCard } from '../components/ShipmentCard';
import { usePreferences } from '../hooks/usePreferences';
import { useShipments } from '../hooks/useShipments';
import { useWatchlistStore } from '../store/watchlistStore';
import { COLORS, SPACING } from '../theme/colors';
import type { RootTabParamList } from '../types/navigation';

type WatchlistNavigation = BottomTabNavigationProp<RootTabParamList, 'WatchlistTab'>;

export function WatchlistScreen() {
  const navigation = useNavigation<WatchlistNavigation>();
  const { data, isPending, isError, refetch } = useShipments();
  const { compactMode } = usePreferences();

  const watchedIds = useWatchlistStore((state) => state.watchedIds);
  const toggleWatch = useWatchlistStore((state) => state.toggleWatch);
  const clearWatchlist = useWatchlistStore((state) => state.clearWatchlist);

  const watched = (data ?? []).filter((shipment) => watchedIds.includes(shipment.id));

  let emptyContent = (
    <EmptyState message="Aún no sigues ningún envío. Toca la estrella en la lista de Shipments." />
  );
  if (isPending) {
    emptyContent = <LoadingState />;
  } else if (isError) {
    emptyContent = (
      <ErrorState message="No se pudieron cargar los envíos." onRetry={() => refetch()} />
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScreenHeader title="Seguimiento" subtitle={`${watched.length} envíos en seguimiento`}>
        {watched.length > 0 && (
          <View style={styles.action}>
            <ActionButton label="Vaciar lista" variant="secondary" onPress={clearWatchlist} />
          </View>
        )}
      </ScreenHeader>
      <FlatList
        data={watched}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ShipmentCard
            shipment={item}
            watched
            compact={compactMode}
            onPress={() =>
              navigation.navigate('ShipmentsTab', {
                screen: 'ShipmentDetail',
                params: { shipmentId: item.id },
              })
            }
            onToggleWatch={() => toggleWatch(item.id)}
          />
        )}
        contentContainerStyle={styles.list}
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
  action: {
    marginTop: SPACING.md,
  },
  list: {
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.lg,
  },
});