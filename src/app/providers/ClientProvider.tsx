import type { ReactNode } from 'react';
import { QueueProvider } from '@/features/generation-queue';
import { ThemeProvider } from '@/shared/hooks/useTheme';
export function ClientProvider({ children }: { children: ReactNode }) {
  return (
    <>
      <ThemeProvider>
        <QueueProvider>{children}</QueueProvider>
      </ThemeProvider>
    </>
  );
}
