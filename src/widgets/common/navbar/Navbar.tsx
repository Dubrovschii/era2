import { FC, useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import img from '@/assets/E.svg';

import { Search, X, Moon, Sun } from 'lucide-react';
import { useTheme } from '@/shared/hooks/useTheme';
import { cn } from '@/shared/lib/cn';
import Button from '@/widgets/ui/Button';
import { useAppMediaQuery } from '@/shared/hooks/useMediaQuery';
type NavbarProps = {
  className?: string;
  searchQuery: string;
  onSearchQuery: (v: string) => void;
};

const Navbar: FC<NavbarProps> = ({ className, searchQuery, onSearchQuery }) => {
  const { theme, toggleTheme } = useTheme();
  const { isMobile, isDesktop } = useAppMediaQuery();
  const [showModal, setShowModal] = useState<boolean>(false);

  const [localSearch, setLocalSearch] = useState(searchQuery);
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  const handleSearch = (v: string) => {
    setLocalSearch(v);
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => onSearchQuery(v), 280);
  };
  const isDarkTheme = theme === 'dark';

  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!showModal) return;
    function close(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node))
        setShowModal(false);
    }
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [showModal]);

  useEffect(() => {
    console.log(showModal);
  }, [showModal]);
  useEffect(() => () => clearTimeout(debounceRef.current), []);

  // Keep local in sync if parent resets searchQuery externally
  useEffect(() => {
    setLocalSearch(searchQuery);
  }, [searchQuery]);

  const handleShowModal = () => setShowModal((v) => !v);
  return (
    <nav
      className={cn(
        'flex px-[16px] md:px-[24px] py-4 justify-between items-center border-b border-era-line relative',
        isDarkTheme ? 'bg-era-bg' : 'bg-[var(--core-foreground)]',
        className,
      )}
    >
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2.5 outline-none">
        <img src={img} alt="ERA2 logo" className="w-6 h-6" />
        <span className="text-era-fg text-h4 font-semibold">era2</span>
        <span className="text-era-fgMute font-mono text-mono">.ai</span>
      </Link>

      <div className="flex items-center gap-x-[8px]">
        {}
        {isDesktop ? (
          <div className="relative shrink-0">
            <Search
              size={14}
              className="block md:hidden absolute left-2.5 top-1/2 -translate-y-1/2 text-era-fgLow pointer-events-none"
            />

            <input
              type="text"
              value={localSearch}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder={isMobile ? '' : 'Поиск моделей'}
              className={cn(
                'pl-[12px] pr-8 py-[9px] rounded-[16px] max-w-[160px] w-full text-body-sm',
                'border border-era-line text-[15px] h-[36px]',
                'text-era-fgMute placeholder:text-era-fgMute font placeholder:text-[var(--body-small-size)]',
                'focus:outline-none focus:border-era-accent transition-colors',
                isDarkTheme
                  ? 'bg-era-secondary'
                  : 'bg-[var(--core-foreground)]',
              )}
            />

            {localSearch && (
              <button
                type="button"
                onClick={() => handleSearch('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-era-fgLow hover:text-era-fg transition-colors"
                aria-label="Очистить поиск"
              >
                <X size={14} />
              </button>
            )}
          </div>
        ) : (
          <Button
            onClick={handleShowModal}
            size={'md'}
            icon={<Search size={14} />}
            variant={'outline'}
          />
        )}

        <Button
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}
          icon={theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          size={'md'}
          variant={'outline'}
        />
        <Button
          onClick={handleShowModal}
          size={'md'}
          label="A"
          variant={'login'}
        />
      </div>

      {showModal && (
        <div className="absolute right-0 top-full mt-1 z-50 min-w-full rounded-xl border border-[var(--era-line)] bg-[var(--era-bg2)] shadow-xl p-1">
          <div className="relative">
            <input
              type="text"
              value={localSearch}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder={'Поиск моделей'}
              className={cn(
                'pl-[12px] pr-8 py-[9px] rounded-[16px] max-w-full w-full text-body-sm',
                'border border-era-line text-[15px] h-[36px]',
                'text-era-fgMute placeholder:text-era-fgMute font placeholder:text-[var(--body-small-size)]',
                'focus:outline-none focus:border-era-accent transition-colors',
                isDarkTheme
                  ? 'bg-era-secondary'
                  : 'bg-[var(--core-foreground)]',
              )}
            />

            {localSearch && (
              <button
                type="button"
                onClick={() => handleSearch('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-era-fgLow hover:text-era-fg transition-colors"
                aria-label="Очистить поиск"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
