import { FC } from 'react';
import ThemeToggle from './ThemeToggle';
import { Icon } from './icons';
import { Theme } from '@/types';
import { Button } from '@/components/ui/button';

interface NavbarProps {
    theme: Theme;
    toggleTheme: () => void;
    toggleSearch: () => void;
    isSearchVisible?: boolean;
}

const Navbar: FC<NavbarProps> = ({ theme, toggleTheme, toggleSearch, isSearchVisible = false }) => {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 shadow-sm backdrop-blur-lg">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
              <Icon name="Shield" className="size-5" />
            </span>
            <h1 className="truncate text-lg font-bold tracking-tight sm:text-xl">Privacy Picks</h1>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Button
            onClick={toggleSearch}
            variant={isSearchVisible ? 'default' : 'secondary'}
            size="icon"
            className="size-10 rounded-full aria-expanded:border-primary/40 sm:h-10 sm:w-auto sm:px-4"
            aria-label="Toggle search bar"
            aria-expanded={isSearchVisible}
          >
            <Icon name="Search" size={20} />
            <span className="hidden sm:inline">Search &amp; filter</span>
          </Button>
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
