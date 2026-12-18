import { combatantApi } from "@src/entities/combatant";
import { useToastStore } from "@src/shared/ui/toast";
import { computed, watch } from "vue";
import { useQuery } from "@tanstack/vue-query";

export function useNpcs() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["npcs"],
    queryFn: ({ signal }) => combatantApi.fetchList(signal),
  });

  const npcs = computed(() => data.value ?? []);
  const toastStore = useToastStore();

  watch(error, (newError) => {
    if (newError) {
      toastStore.addToast("NPC list hasn't been loaded", "warning");
    }
  });

  return { npcs, loading: isLoading, error };
}
