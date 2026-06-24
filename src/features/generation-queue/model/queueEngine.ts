import {
  MAX_CONCURRENT,
  FAILURE_RATE,
  FAILURE_MESSAGES,
  TICK_INTERVAL_MIN,
  TICK_INTERVAL_MAX,
} from './constants';
import type { GenerationTask } from '@/entities/generation-task';
import type { QueueAction } from './queueReducer';

// Per-type speed multipliers (higher = slower ticks for video/audio)
const TYPE_SPEED: Record<string, number> = {
  text:  1.0,
  image: 1.4,
  video: 3.0,
  audio: 2.2,
};

function rand(min: number, max: number) {
  return Math.floor(Math.random() * (max - min) + min);
}

type Dispatch = (action: QueueAction) => void;
type GetState = () => { tasks: GenerationTask[] };

export function startQueueEngine(dispatch: Dispatch, getState: GetState) {
  // taskId → intervalId
  const timers = new Map<string, ReturnType<typeof setInterval>>();

  function stopTask(id: string) {
    const t = timers.get(id);
    if (t !== undefined) {
      clearInterval(t);
      timers.delete(id);
    }
  }

  function startTask(task: GenerationTask) {
    if (timers.has(task.id)) return;

    dispatch({ type: 'SET_STATUS', id: task.id, status: 'running' });

    const speedMul = TYPE_SPEED[task.type] ?? 1;
    const interval = Math.round(rand(TICK_INTERVAL_MIN, TICK_INTERVAL_MAX) * speedMul);

    const timer = setInterval(() => {
      const { tasks } = getState();
      const current = tasks.find((t) => t.id === task.id);

      // Task was canceled/deleted externally
      if (!current || current.status !== 'running') {
        stopTask(task.id);
        return;
      }

      // Random failure — probability scaled per-tick
      if (Math.random() < FAILURE_RATE * (interval / 3000)) {
        const error = FAILURE_MESSAGES[Math.floor(Math.random() * FAILURE_MESSAGES.length)]!;
        dispatch({ type: 'SET_STATUS', id: task.id, status: 'failed', error });
        stopTask(task.id);
        return;
      }

      const delta = rand(4, 14);
      const next = current.progress + delta;

      if (next >= 100) {
        dispatch({ type: 'TICK_PROGRESS', id: task.id, delta: 100 - current.progress });
        dispatch({ type: 'SET_STATUS', id: task.id, status: 'done' });
        stopTask(task.id);
      } else {
        dispatch({ type: 'TICK_PROGRESS', id: task.id, delta });
      }
    }, interval);

    timers.set(task.id, timer);
  }

  function tick() {
    const { tasks } = getState();
    const running = tasks.filter((t) => t.status === 'running');
    const queued  = tasks
      .filter((t) => t.status === 'queued')
      .sort((a, b) => a.createdAt - b.createdAt);

    // Clean up timers for tasks no longer running
    for (const [id] of timers) {
      const t = tasks.find((t) => t.id === id);
      if (!t || t.status !== 'running') stopTask(id);
    }

    // Fill free slots (FIFO)
    const freeSlots = MAX_CONCURRENT - running.length;
    for (let i = 0; i < freeSlots && i < queued.length; i++) {
      startTask(queued[i]!);
    }
  }

  const mainLoop = setInterval(tick, 500);

  return {
    stop() {
      clearInterval(mainLoop);
      for (const [id] of timers) stopTask(id);
    },
  };
}
