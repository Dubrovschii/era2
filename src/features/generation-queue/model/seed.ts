import { GenerationTask } from '@/features/generation-queue/model/types';

const now = Date.now();

export const seedTasks: GenerationTask[] = [
  {
    id: '1',
    title: 'Generate cyberpunk city',
    type: 'image',
    status: 'running',
    progress: 35,
    createdAt: now - 10000,
  },
  {
    id: '2',
    title: 'Voice narration',
    type: 'audio',
    status: 'running',
    progress: 62,
    createdAt: now - 9000,
  },
  {
    id: '3',
    title: 'Short ad video',
    type: 'video',
    status: 'queued',
    progress: 0,
    createdAt: now - 8000,
  },
  {
    id: '4',
    title: 'Blog article',
    type: 'text',
    status: 'queued',
    progress: 0,
    createdAt: now - 7000,
  },
  {
    id: '5',
    title: 'Logo concept',
    type: 'image',
    status: 'done',
    progress: 100,
    createdAt: now - 6000,
  },
  {
    id: '6',
    title: 'Music track',
    type: 'audio',
    status: 'failed',
    progress: 40,
    error: 'Превышено время ожидания',
    createdAt: now - 5000,
  },
];
