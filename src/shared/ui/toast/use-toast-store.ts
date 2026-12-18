import { defineStore } from "pinia";
import { ref } from "vue";

export interface ToastItem {
  id: string;
  message: string;
  type: "success" | "warning" | "error" | "info";
}

export const useToastStore = defineStore("toast", () => {
  const toasts = ref<ToastItem[]>([]);

  const removeToast = (id: string) => {
    toasts.value = toasts.value.filter((toast) => toast.id !== id);
  };

  const addToast = (message: string, type: ToastItem["type"] = "info") => {
    const id = crypto.randomUUID();
    const newToast: ToastItem = { id, message, type };

    toasts.value.push(newToast);

    setTimeout(() => {
      removeToast(id);
    }, 3000);
  };

  return {
    toasts,
    addToast,
    removeToast,
  };
});
