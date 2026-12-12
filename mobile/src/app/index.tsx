import { router, Stack } from "expo-router";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useAuth } from "../features/auth/hooks/useAuth";
import { housekeepingTaskStatuses } from "../features/housekeepings/housekeepingStatuses";
import { useMyTasks } from "../features/housekeepings/hooks/useMyTasks";
import { formatDate } from "../lib/dates";

export default function MyTasksScreen() {
  const { user, logout } = useAuth();
  const { tasks, isLoading, error, isRefreshing, refresh } = useMyTasks();

  return (
    <>
      <Stack.Screen
        options={{
          title: "Moje zadania",
          headerRight: () => (
            <Pressable onPress={logout} hitSlop={8}>
              <Text style={styles.logout}>Wyloguj</Text>
            </Pressable>
          ),
        }}
      />

      {isLoading && <ActivityIndicator size="large" style={styles.center} />}

      {error && <Text style={styles.error}>{error}</Text>}

      {!isLoading && !error && (
        <FlatList
          data={tasks}
          keyExtractor={(task) => String(task.id)}
          refreshing={isRefreshing}
          onRefresh={refresh}
          contentContainerStyle={styles.list}
          ListHeaderComponent={
            <Text style={styles.greeting}>Cześć, {user?.fullName}</Text>
          }
          ListEmptyComponent={
            <Text style={styles.empty}>
              Nie masz teraz zadań. Pociągnij w dół, aby odświeżyć.
            </Text>
          }
          renderItem={({ item }) => {
            const status = housekeepingTaskStatuses[item.status];

            return (
              <Pressable
                style={({ pressed }) => [
                  styles.card,
                  pressed && styles.cardPressed,
                ]}
                onPress={() => router.push(`/task/${item.id}`)}
              >
                <View style={styles.cardHeader}>
                  <Text style={styles.room}>Pokój {item.roomNumber}</Text>
                  <View
                    style={[
                      styles.badge,
                      { backgroundColor: status.backgroundColor },
                    ]}
                  >
                    <Text
                      style={[styles.badgeText, { color: status.textColor }]}
                    >
                      {status.label}
                    </Text>
                  </View>
                </View>

                <Text style={styles.details}>
                  {formatDate(item.scheduledDate)}
                </Text>

                {item.checklistTotal > 0 && (
                  <Text style={styles.details}>
                    Checklista: {item.checklistDone} / {item.checklistTotal}
                  </Text>
                )}
              </Pressable>
            );
          }}
        />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1 },
  error: { margin: 16, color: "#a33b3b" },
  logout: { color: "#24476b", fontWeight: "600" },
  list: { padding: 16, gap: 12 },
  greeting: { fontSize: 18, color: "#1c2a38", marginBottom: 4 },
  empty: { color: "#5d6b78", textAlign: "center", marginTop: 32 },
  card: { backgroundColor: "#ffffff", borderRadius: 8, padding: 16 },
  cardPressed: { opacity: 0.7 },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  room: { fontSize: 20, fontWeight: "700", color: "#1c2a38" },
  badge: { borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4 },
  badgeText: { fontSize: 13, fontWeight: "600" },
  details: { marginTop: 6, color: "#5d6b78" },
});
