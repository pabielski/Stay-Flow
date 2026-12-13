import { router, Stack, useLocalSearchParams } from "expo-router";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { housekeepingTaskStatuses } from "../../features/housekeepings/housekeepingStatuses";
import { useCompleteTask } from "../../features/housekeepings/hooks/useCompleteTask";
import { useSetChecklistItem } from "../../features/housekeepings/hooks/useSetChecklistItem";
import { useStartTask } from "../../features/housekeepings/hooks/useStartTask";
import { useTaskDetails } from "../../features/housekeepings/hooks/useTaskDetails";
import { useElapsedTime } from "../../hooks/useElapsedTime";
import { formatDate } from "../../lib/dates";

export default function TaskScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const taskId = Number(id);

  const { task, isLoading, error } = useTaskDetails(taskId);
  const startTask = useStartTask();
  const setChecklistItem = useSetChecklistItem();
  const completeTask = useCompleteTask();

  const elapsed = useElapsedTime(
    task?.status === "in_progress" ? task.startedAt : null,
  );

  if (isLoading) {
    return <ActivityIndicator size="large" style={styles.center} />;
  }

  if (error || task === null) {
    return (
      <Text style={styles.error}>{error ?? "Nie znaleziono zadania."}</Text>
    );
  }

  const status = housekeepingTaskStatuses[task.status];
  const isInProgress = task.status === "in_progress";
  const canStart = task.status === "assigned" || task.status === "needs_rework";

  const missingRequiredItems = task.items.filter(
    (item) => item.isRequired && !item.isDone,
  ).length;

  const actionError =
    startTask.error?.message ??
    setChecklistItem.error?.message ??
    completeTask.error?.message ??
    null;

  const handleComplete = () => {
    completeTask.mutate(taskId, {
      onSuccess: () => router.back(),
    });
  };

  return (
    <>
      <Stack.Screen options={{ title: `Pokój ${task.roomNumber}` }} />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View
            style={[styles.badge, { backgroundColor: status.backgroundColor }]}
          >
            <Text style={[styles.badgeText, { color: status.textColor }]}>
              {status.label}
            </Text>
          </View>
          <Text style={styles.details}>{formatDate(task.scheduledDate)}</Text>
        </View>

        {elapsed !== null && (
          <View style={styles.timer}>
            <Text style={styles.timerLabel}>Czas sprzątania</Text>
            <Text style={styles.timerValue}>{elapsed}</Text>
          </View>
        )}

        {actionError && <Text style={styles.error}>{actionError}</Text>}

        {task.status === "needs_rework" && task.inspectionNotes && (
          <View style={styles.reworkBox}>
            <Text style={styles.reworkTitle}>Uwagi managera</Text>
            <Text style={styles.reworkText}>{task.inspectionNotes}</Text>
          </View>
        )}

        {canStart && (
          <Text style={styles.hint}>
            Rozpocznij sprzątanie, aby odhaczać punkty checklisty.
          </Text>
        )}

        {task.items.length === 0 && (
          <Text style={styles.hint}>To zadanie nie ma checklisty.</Text>
        )}

        {task.items.map((item) => (
          <Pressable
            key={item.id}
            style={({ pressed }) => [
              styles.item,
              pressed && isInProgress && styles.itemPressed,
            ]}
            disabled={!isInProgress || setChecklistItem.isPending}
            onPress={() =>
              setChecklistItem.mutate({
                taskId,
                itemId: item.id,
                isDone: !item.isDone,
              })
            }
          >
            <View style={[styles.checkbox, item.isDone && styles.checkboxDone]}>
              {item.isDone && <Text style={styles.checkmark}>✓</Text>}
            </View>
            <View style={styles.itemText}>
              <Text
                style={[
                  styles.description,
                  item.isDone && styles.descriptionDone,
                ]}
              >
                {item.description}
              </Text>
              {!item.isRequired && (
                <Text style={styles.optional}>opcjonalny</Text>
              )}
            </View>
          </Pressable>
        ))}
      </ScrollView>

      <SafeAreaView edges={["bottom"]} style={styles.footer}>
        {canStart && (
          <Pressable
            style={[
              styles.button,
              startTask.isPending && styles.buttonDisabled,
            ]}
            disabled={startTask.isPending}
            onPress={() => startTask.mutate(taskId)}
          >
            <Text style={styles.buttonText}>Rozpocznij sprzątanie</Text>
          </Pressable>
        )}

        {isInProgress && (
          <>
            {missingRequiredItems > 0 && (
              <Text style={styles.hint}>
                Pozostało wymaganych punktów: {missingRequiredItems}
              </Text>
            )}
            <Pressable
              style={[
                styles.button,
                styles.buttonComplete,
                (missingRequiredItems > 0 || completeTask.isPending) &&
                  styles.buttonDisabled,
              ]}
              disabled={missingRequiredItems > 0 || completeTask.isPending}
              onPress={handleComplete}
            >
              <Text style={styles.buttonText}>Zakończ sprzątanie</Text>
            </Pressable>
          </>
        )}
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1 },
  error: { marginVertical: 8, marginHorizontal: 16, color: "#a33b3b" },
  content: { padding: 16, gap: 10 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 4,
  },
  badge: { borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4 },
  badgeText: { fontSize: 13, fontWeight: "600" },
  details: { color: "#5d6b78" },
  hint: { color: "#5d6b78", textAlign: "center" },
  timer: {
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderRadius: 8,
    padding: 12,
  },
  timerLabel: { fontSize: 13, color: "#5d6b78" },
  timerValue: {
    fontSize: 32,
    fontWeight: "700",
    color: "#1c2a38",
    fontVariant: ["tabular-nums"],
  },
  reworkBox: {
    backgroundColor: "#fbe7e7",
    borderRadius: 8,
    padding: 12,
    gap: 4,
  },
  reworkTitle: { fontSize: 13, fontWeight: "600", color: "#a33b3b" },
  reworkText: { fontSize: 16, color: "#1c2a38" },
  item: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#ffffff",
    borderRadius: 8,
    padding: 14,
  },
  itemPressed: { opacity: 0.7 },
  checkbox: {
    width: 26,
    height: 26,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#9aa7b3",
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxDone: { backgroundColor: "#3f7457", borderColor: "#3f7457" },
  checkmark: { color: "#ffffff", fontWeight: "700" },
  itemText: { flex: 1 },
  description: { fontSize: 16, color: "#1c2a38" },
  descriptionDone: { color: "#9aa7b3", textDecorationLine: "line-through" },
  optional: { marginTop: 2, fontSize: 12, color: "#9aa7b3" },
  footer: { padding: 16, gap: 8 },
  button: {
    backgroundColor: "#24476b",
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: "center",
  },
  buttonComplete: { backgroundColor: "#3f7457" },
  buttonDisabled: { opacity: 0.5 },
  buttonText: { color: "#ffffff", fontSize: 16, fontWeight: "600" },
});
