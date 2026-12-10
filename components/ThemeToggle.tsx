import { FC } from 'react';
import { Icon } from './icons';
import { Theme } from '@/types';
import { Button } from '@/components/ui/button';

interface ThemeToggleProps {
    theme: Theme;
    toggleTheme: () => void;
}

const ThemeToggle: FC<ThemeToggleProps> = ({ theme, toggleTheme }) => {
  return (
    <Button
      onClick={toggleTheme}
      variant="secondary"
      size="icon"
      className="rounded-full"
      aria-label="Toggle theme"
    >
      {theme === 'light' ? <Icon name="Moon" size={20} /> : <Icon name="Sun" size={20} />}
    </Button>
  );
};

export default ThemeToggle;
