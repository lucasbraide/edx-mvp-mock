import { create } from "zustand";

interface DashboardStore {
  // XP e gamificação
  xp: number;
  streak: number;
  // Progresso do conteúdo atual
  videoProgress: number; // 0–1
  videoCompleted: boolean;
  completedContentIds: string[];
  // Avatar emoji do perfil
  avatarEmoji: string;
  // Nível atual da trilha (null = usa diagnosisResult.level como fallback)
  currentLevel: "basic" | "intermediate" | "advanced" | null;

  // Ações
  addXP: (amount: number) => void;
  setVideoProgress: (p: number) => void;
  markContentCompleted: (id: string) => void;
  setAvatarEmoji: (emoji: string) => void;
  setCurrentLevel: (level: "basic" | "intermediate" | "advanced") => void;
  resetSession: () => void;
}

const initialState = {
  xp: 45,
  streak: 5,
  videoProgress: 0,
  videoCompleted: false,
  completedContentIds: [] as string[],
  avatarEmoji: "🦊",
  currentLevel: null as "basic" | "intermediate" | "advanced" | null,
};

export const useDashboardStore = create<DashboardStore>((set) => ({
  ...initialState,
  addXP: (amount) => set((s) => ({ xp: s.xp + amount })),
  setVideoProgress: (p) =>
    set((s) => {
      const clamped = Math.max(0, Math.min(1, p));
      return {
        videoProgress: clamped,
        videoCompleted: s.videoCompleted || clamped >= 1,
      };
    }),
  markContentCompleted: (id) =>
    set((s) => ({
      completedContentIds: s.completedContentIds.includes(id)
        ? s.completedContentIds
        : [...s.completedContentIds, id],
    })),
  setAvatarEmoji: (emoji) => set({ avatarEmoji: emoji }),
  setCurrentLevel: (level) => set({ currentLevel: level }),
  resetSession: () => set(initialState),
}));
