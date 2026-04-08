import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import type { LearningTrack } from '@/features/learning/data/react-refresh'

type UiStore = {
  sidebarOpen: boolean
  selectedTrack: LearningTrack
  toggleSidebar: () => void
  setSidebarOpen: (value: boolean) => void
  setSelectedTrack: (track: LearningTrack) => void
}

export const useUiStore = create<UiStore>()(
  persist(
    (set) => ({
      sidebarOpen: false,
      selectedTrack: 'all',
      toggleSidebar: () =>
        set((state) => ({
          sidebarOpen: !state.sidebarOpen,
        })),
      setSidebarOpen: (value) => set({ sidebarOpen: value }),
      setSelectedTrack: (track) => set({ selectedTrack: track }),
    }),
    {
      name: 'react-2026-ui',
      storage: createJSONStorage(() => localStorage),
      // Persistimos solo preferencias visuales. Nada sensible de auth deberia terminar aqui.
      partialize: (state) => ({
        sidebarOpen: state.sidebarOpen,
        selectedTrack: state.selectedTrack,
      }),
    },
  ),
)
