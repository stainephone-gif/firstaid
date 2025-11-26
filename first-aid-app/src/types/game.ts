export interface GameState {
  phase: 'intro' | 'assessment' | 'action' | 'feedback' | 'complete';
  score: number;
  maxScore: number;
  actions: ActionItem[];
  currentActionIndex: number;
  timeElapsed: number;
  mistakes: number;
  patientCondition: PatientCondition;
}

export interface PatientCondition {
  consciousness: 'unconscious' | 'responsive' | 'unresponsive';
  breathing: boolean;
  pulse: boolean;
  bleeding: boolean;
  heartRate: number;
}

export interface ActionItem {
  id: string;
  type: 'tap' | 'hold' | 'rhythm' | 'drag' | 'sequence';
  title: string;
  description: string;
  requiredDuration?: number; // for hold actions in ms
  requiredTaps?: number; // for rhythm actions
  targetBPM?: number; // beats per minute for CPR
  completed: boolean;
  accuracy?: number; // 0-100
  options?: ActionOption[];
}

export interface ActionOption {
  id: string;
  label: string;
  correct: boolean;
  feedback: string;
}

export interface GameScenario {
  id: string;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  initialPatientCondition: PatientCondition;
  actions: Omit<ActionItem, 'completed' | 'accuracy'>[];
  educationalContent: EducationalContent[];
}

export interface EducationalContent {
  title: string;
  content: string;
  imageUrl?: string;
  videoUrl?: string;
}
