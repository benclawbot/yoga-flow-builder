import { Posture } from './postures';

export interface RoutinePosture extends Posture {
  routineId: string;
  duration: number; // custom duration for this routine
  order: number;
  notes: string;
}

export interface Routine {
  id: string;
  name: string;
  description: string;
  difficulty: 'all-levels' | 'beginner' | 'intermediate' | 'advanced';
  duration: number; // total duration in minutes
  postures: RoutinePosture[];
  createdAt: Date;
  updatedAt: Date;
  tags: string[];
}
