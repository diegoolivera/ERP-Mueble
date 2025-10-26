import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface SystemConfig {
  nombre: string
  colorPrimario: string
  colorSecundario: string
  colorAcento: string
}

interface SystemConfigStore {
  config: SystemConfig
  updateConfig: (config: Partial<SystemConfig>) => void
  resetConfig: () => void
}

const defaultConfig: SystemConfig = {
  nombre: "Mueblería",
  colorPrimario: "#0ea5e9",
  colorSecundario: "#8b5cf6",
  colorAcento: "#f59e0b",
}

export const useSystemConfig = create<SystemConfigStore>()(
  persist(
    (set) => ({
      config: defaultConfig,
      updateConfig: (newConfig) =>
        set((state) => ({
          config: { ...state.config, ...newConfig },
        })),
      resetConfig: () => set({ config: defaultConfig }),
    }),
    {
      name: "system-config",
    },
  ),
)
