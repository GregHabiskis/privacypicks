import { FC, useEffect, useRef } from 'react';
import { Icon } from './icons';
import TableOfContents from './TableOfContents';
import { ResourceCategory } from '@/types';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

interface SidebarProps {
    data: ResourceCategory[];
    isOpen: boolean;
    toggleSidebar: () => void;
}

/**
 * Always-mounted off-canvas drawer. Opening/closing is a single
 * transform/opacity class toggle — no portal mount, scroll lock, or
 * subtree re-render on click — so it responds instantly. The closed
 * panel is `inert` (removed from tab order) and aria-hidden.
 */
const Sidebar: FC<SidebarProps> = ({ data, isOpen, toggleSidebar }) => {
  const panelRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    panelRef.current?.toggleAttribute('inert', !isOpen);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    closeButtonRef.current?.focus({ preventScroll: true });
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') toggleSidebar();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, toggleSidebar]);

  const handleLinkClick = () => {
    if (isOpen) {
      toggleSidebar();
    }
  };

  return (
    <>
      <div
        aria-hidden="true"
        onClick={toggleSidebar}
        className={`fixed inset-0 z-50 bg-black/50 ${
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />
      <aside
        ref={panelRef}
        id="site-sidebar"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation and table of contents"
        aria-hidden={!isOpen}
        className={`fixed inset-y-0 right-0 z-50 flex w-80 max-w-[88vw] flex-col rounded-l-2xl border-l bg-background shadow-lg sm:max-w-sm ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="h-full overflow-y-auto overscroll-contain">
          <div className="p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                  <Icon name="Shield" className="size-4" />
                </span>
                <h2 className="text-lg font-bold tracking-tight">Menu</h2>
              </div>
              <Button
                ref={closeButtonRef}
                variant="ghost"
                size="icon-sm"
                className="shrink-0 rounded-full"
                aria-label="Close menu"
                onClick={toggleSidebar}
              >
                <Icon name="X" size={20} />
              </Button>
            </div>
            <Separator className="my-5" />
            <TableOfContents data={data} onLinkClick={handleLinkClick} />
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
