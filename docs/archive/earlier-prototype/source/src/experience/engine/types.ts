import type { ComponentType, RefObject } from 'react';

export interface SceneProps {
  subject: string;
  ingredient: string;
  externalModel?: string;
  reduced: boolean;
  compact: boolean;
  onSparkComplete: () => void;
}
export interface SceneDefinition {
  view: ComponentType<SceneProps>;
  camera: [number, number, number];
  target: [number, number, number];
}
export interface ExperienceProps {
  scenes: Readonly<Record<string, SceneDefinition>>;
  sceneId: string;
  subject: string;
  ingredient: string;
  externalModel?: string;
  active: boolean;
  compact: boolean;
  reduced: boolean;
  pointer: RefObject<{ x: number; y: number }>;
  geometry: RefObject<{ progress: number } | null>;
  onState: (ready: boolean) => void;
  onSparkComplete: () => void;
}
