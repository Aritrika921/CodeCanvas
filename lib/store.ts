import { create } from "zustand";
import type { AnimationData, VisualizationStep } from "./visualizer";

interface AnimationStore {
  // Code animation state
  code: string;
  language: string;
  animationData: AnimationData | null;
  currentStep: number;
  isPlaying: boolean;
  speed: number;
  isLoading: boolean;
  error: string | null;

  // Actions
  setCode: (code: string) => void;
  setLanguage: (lang: string) => void;
  setAnimationData: (data: AnimationData | null) => void;
  setCurrentStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  togglePlay: () => void;
  setSpeed: (speed: number) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;

  // Current step data
  getCurrentStep: () => VisualizationStep | null;
}

export const useAnimationStore = create<AnimationStore>((set, get) => ({
  code: "",
  language: "python",
  animationData: null,
  currentStep: 0,
  isPlaying: false,
  speed: 1,
  isLoading: false,
  error: null,

  setCode: (code) => set({ code }),
  setLanguage: (language) => set({ language }),
  setAnimationData: (animationData) => set({ animationData, currentStep: 0 }),
  setCurrentStep: (currentStep) => set({ currentStep }),
  nextStep: () => {
    const { currentStep, animationData } = get();
    if (animationData && currentStep < animationData.steps.length - 1) {
      set({ currentStep: currentStep + 1 });
    } else {
      set({ isPlaying: false });
    }
  },
  prevStep: () => {
    const { currentStep } = get();
    if (currentStep > 0) set({ currentStep: currentStep - 1 });
  },
  togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),
  setSpeed: (speed) => set({ speed }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  reset: () =>
    set({
      currentStep: 0,
      isPlaying: false,
      animationData: null,
      error: null,
    }),

  getCurrentStep: () => {
    const { animationData, currentStep } = get();
    if (!animationData || animationData.steps.length === 0) return null;
    return animationData.steps[currentStep] || null;
  },
}));

// Problem explanation store
interface ProblemStore {
  problem: string;
  explanation: Record<string, unknown> | null;
  isLoading: boolean;
  streamedText: string;
  error: string | null;

  setProblem: (problem: string) => void;
  setExplanation: (explanation: Record<string, unknown> | null) => void;
  setLoading: (loading: boolean) => void;
  appendStreamedText: (text: string) => void;
  clearStreamedText: () => void;
  setError: (error: string | null) => void;
}

export const useProblemStore = create<ProblemStore>((set) => ({
  problem: "",
  explanation: null,
  isLoading: false,
  streamedText: "",
  error: null,

  setProblem: (problem) => set({ problem }),
  setExplanation: (explanation) => set({ explanation }),
  setLoading: (isLoading) => set({ isLoading }),
  appendStreamedText: (text) =>
    set((state) => ({ streamedText: state.streamedText + text })),
  clearStreamedText: () => set({ streamedText: "" }),
  setError: (error) => set({ error }),
}));
