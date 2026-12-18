import { ref } from "vue";
import { useToastStore } from "@src/shared/ui/toast";
import { combatantApi } from "@src/entities/combatant";

export function useNpcDetails() {
  const isNpcDetailsLoading = ref(false);
  const toastStore = useToastStore();

  const loadNpcDetails = async (npcIndex: string) => {
    isNpcDetailsLoading.value = true;

    try {
      const fullData = await combatantApi.fetchDetails(npcIndex);
      return {
        name: fullData.name,
        hp: fullData.hit_points || 1,
      };
    } catch {
      toastStore.addToast("Failed to load NPC stats from server", "error");
      return null;
    } finally {
      isNpcDetailsLoading.value = false;
    }
  };

  return { loadNpcDetails, isNpcDetailsLoading };
}
