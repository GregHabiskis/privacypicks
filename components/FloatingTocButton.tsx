import { FC } from 'react';
import { Icon } from './icons';
import { Button } from '@/components/ui/button';

interface FloatingTocButtonProps {
    toggleSidebar: () => void;
    isOpen: boolean;
}

const FloatingTocButton: FC<FloatingTocButtonProps> = ({ toggleSidebar, isOpen }) => {
  return (
    <Button
      onClick={toggleSidebar}
      className="pulse-animation fixed top-1/2 right-0 z-40 flex size-12 items-center justify-center rounded-r-none rounded-l-2xl shadow-xl sm:size-14"
      aria-label={isOpen ? 'Close table of contents' : 'Open table of contents'}
      aria-expanded={isOpen}
    >
      <Icon name={isOpen ? 'X' : 'Menu'} size={24} />
    </Button>
  );
};

export default FloatingTocButton;
