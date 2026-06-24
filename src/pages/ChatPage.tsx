import { useNavigate } from 'react-router-dom';

export const ChatPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[var(--era-bg)] flex flex-col items-center justify-center gap-4 p-8">
      <div className="text-center">
        <h1 className="text-2xl font-semibold text-[var(--era-fg)] mb-2">
          ERA2 Chat
        </h1>
        <p className="text-sm text-[var(--era-fg-mute)] mb-6">
          Экран чата (заглушка). StatusBar виден снизу-справа.
        </p>
        <button
          onClick={() => navigate('/')}
          className="px-5 py-2.5 rounded-xl bg-[var(--era-accent)] text-white text-sm font-medium hover:opacity-90 transition-opacity"
        >
          ← Открыть очередь
        </button>
      </div>
    </div>
  );
};
