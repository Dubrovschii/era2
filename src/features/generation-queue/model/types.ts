export type TaskType = 'text' | 'image' | 'video' | 'audio';

export type TaskStatus = 'queued' | 'running' | 'done' | 'failed' | 'canceled';

export interface GenerationTask {
  id: string;
  title: string;
  type: TaskType;
  status: TaskStatus;
  progress: number;
  error?: string;
  createdAt: number;
}
