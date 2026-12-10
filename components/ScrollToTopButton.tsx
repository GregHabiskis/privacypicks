import { FC, useState, useEffect } from 'react';
import { Icon } from './icons';
import { Button } from '@/components/ui/button';

const ScrollToTopButton: FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Show button when page is scrolled down
  const toggleVisibility = () => {
    if (window.scrollY > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  // Set up a scroll event listener
  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility);

    return () => {
      window.removeEventListener('scroll', toggleVisibility);
    };
  }, []);

  // Scroll to top smoothly
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <Button
      onClick={scrollToTop}
      size="icon-lg"
      className={`fixed right-4 bottom-4 z-40 size-11 rounded-full shadow-xl transition-all duration-300 ease-in-out focus-visible:ring-2 focus-visible:ring-ring/60 sm:right-6 sm:bottom-6 ${
        isVisible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
      aria-label="Scroll to top"
    >
      <Icon name="ChevronUp" size={24} />
    </Button>
  );
};

export default ScrollToTopButton;
