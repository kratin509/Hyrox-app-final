// Core domain types — expand as the app grows

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  createdAt: string;
}

export interface Workout {
  id: string;
  title: string;
  description: string;
  durationMinutes: number;
  stations: WorkoutStation[];
}

export interface WorkoutStation {
  id: string;
  name: string;
  reps?: number;
  distanceMeters?: number;
  notes?: string;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  userName: string;
  avatarUrl?: string;
  timeSeconds: number;
  event: string;
  date: string;
}
