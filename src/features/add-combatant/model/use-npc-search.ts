import { useNpcs } from "@src/entities/combatant/model/use-npcs.ts";
import { computed, type MaybeRefOrGetter, toValue } from "vue";

export function useNpcSearch(searchQuery: MaybeRefOrGetter<string>) {
  const { npcs, loading, error } = useNpcs();

  const filteredNpcs = computed(() => {
    const query = toValue(searchQuery).trim().toLowerCase();

    if (!query) {
      return [];
    }

    return npcs.value.filter((npc) => npc.name.toLowerCase().includes(query));
  });

  return {
    filteredNpcs,
    isLoading: loading,
    error,
  };
}
