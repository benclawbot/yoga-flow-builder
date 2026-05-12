import { Routine } from '@/data/types';

const ROUTINES_KEY = 'yoga-flow-routines';

export function saveRoutines(routines: Routine[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(ROUTINES_KEY, JSON.stringify(routines));
  } catch (error) {
    console.error('Failed to save routines:', error);
  }
}

export function loadRoutines(): Routine[] {
  if (typeof window === 'undefined') return [];
  try {
    const data = localStorage.getItem(ROUTINES_KEY);
    if (!data) return [];
    const routines = JSON.parse(data) as Routine[];
    // Convert date strings back to Date objects
    return routines.map(r => ({
      ...r,
      createdAt: new Date(r.createdAt),
      updatedAt: new Date(r.updatedAt),
    }));
  } catch (error) {
    console.error('Failed to load routines:', error);
    return [];
  }
}

export function saveRoutine(routine: Routine): void {
  const routines = loadRoutines();
  const existingIndex = routines.findIndex(r => r.id === routine.id);
  if (existingIndex >= 0) {
    routines[existingIndex] = { ...routine, updatedAt: new Date() };
  } else {
    routines.push({ ...routine, createdAt: new Date(), updatedAt: new Date() });
  }
  saveRoutines(routines);
}

export function deleteRoutine(id: string): void {
  const routines = loadRoutines();
  const filtered = routines.filter(r => r.id !== id);
  saveRoutines(filtered);
}

export function exportRoutineAsText(routine: Routine): string {
  let text = `🧘 ${routine.name}\n`;
  text += `${'═'.repeat(30)}\n`;
  text += `Difficulty: ${routine.difficulty}\n`;
  text += `Total Duration: ${routine.duration} minutes\n`;
  if (routine.description) {
    text += `\n${routine.description}\n`;
  }
  text += `\n${'═'.repeat(30)}\n\n`;

  routine.postures.forEach((posture, index) => {
    text += `${index + 1}. ${posture.name} (${posture.sanskrit})\n`;
    text += `   📍 ${posture.category} | ⏱️ ${posture.duration}s | 📊 ${posture.difficulty}\n`;
    if (posture.notes) {
      text += `   📝 ${posture.notes}\n`;
    }
  });

  text += `\n${'═'.repeat(30)}\n`;
  text += `Created with Yoga Flow Builder 🧘‍♀️`;

  return text;
}
