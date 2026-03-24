import { create } from "zustand";

export type DiagnosisLevel = "basic" | "intermediate" | "advanced";

export interface DiagnosisResult {
  level: DiagnosisLevel;
  score: number;
  mathScore: number;
  portScore: number;
  strengths: string[];
  gaps: string[];
}

export interface DiagnosticAnswer {
  questionId: string;
  subject: string;
  skillLabel: string;
  selectedIndex: number;
  correct: boolean;
}

interface OnboardingStore {
  step: number;
  // Dados do aluno
  studentName: string;
  gender: string;
  age: string;
  grade: string;
  schoolType: string;
  interests: string[];
  favSubject: string;
  hardSubject: string;
  learningStyle: string;
  parentGoal: string;
  // Diagnóstico
  diagnosisAnswers: DiagnosticAnswer[];
  diagnosisResult: DiagnosisResult | null;
  // Ações
  nextStep: () => void;
  prevStep: () => void;
  setStep: (step: number) => void;
  setField: <K extends keyof OnboardingStore>(key: K, value: OnboardingStore[K]) => void;
  addDiagnosisAnswer: (answer: DiagnosticAnswer) => void;
  setDiagnosisResult: (result: DiagnosisResult) => void;
  reset: () => void;
}

const initialState = {
  step: 0,
  studentName: "",
  gender: "",
  age: "",
  grade: "",
  schoolType: "",
  interests: [] as string[],
  favSubject: "",
  hardSubject: "",
  learningStyle: "",
  parentGoal: "",
  diagnosisAnswers: [] as DiagnosticAnswer[],
  diagnosisResult: null as DiagnosisResult | null,
};

export const useOnboardingStore = create<OnboardingStore>((set) => ({
  ...initialState,
  nextStep: () => set((s) => ({ step: s.step + 1 })),
  prevStep: () => set((s) => ({ step: Math.max(0, s.step - 1) })),
  setStep: (step) => set({ step }),
  setField: (key, value) => set({ [key]: value } as Partial<OnboardingStore>),
  addDiagnosisAnswer: (answer) =>
    set((s) => {
      const filtered = s.diagnosisAnswers.filter((a) => a.questionId !== answer.questionId);
      return { diagnosisAnswers: [...filtered, answer] };
    }),
  setDiagnosisResult: (result) => set({ diagnosisResult: result }),
  reset: () => set(initialState),
}));
