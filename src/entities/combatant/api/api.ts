import type {
  DndApiListResponse,
  NpcFullDetails,
  NpcShortInfo,
} from "@src/entities/combatant/model/types.ts";
import { apiInstance } from "@src/shared/api/instance.ts";

export const combatantApi = {
  fetchList: async (signal?: AbortSignal): Promise<NpcShortInfo[]> => {
    const { data } = await apiInstance.get<DndApiListResponse>(`/monsters`, { signal });
    return data.results;
  },
  fetchDetails: async (npcIndex: string, signal?: AbortSignal): Promise<NpcFullDetails> => {
    const { data } = await apiInstance.get<NpcFullDetails>(`/monsters/${npcIndex}`, {
      signal,
    });
    return data;
  },
};
