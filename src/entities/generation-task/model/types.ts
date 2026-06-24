export type TaskType = 'text' | 'image' | 'video' | 'audio';
export type TaskStatus = 'queued' | 'running' | 'done' | 'failed' | 'canceled';

export interface GenerationTask {
  id: string;
  title: string;       // short display title / model name
  type: TaskType;
  model: string;       // model identifier string
  prompt: string;      // full prompt text
  status: TaskStatus;
  progress: number;    // 0–100
  error?: string;
  credits: number;
  createdAt: number;
  startedAt?: number;
  finishedAt?: number;
}
