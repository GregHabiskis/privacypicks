import { FC } from 'react';
import { Icon } from './icons';
import TableOfContents from './TableOfContents';
import { ResourceCategory } from '@/types';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from '@/components/ui/sheet';

interface SidebarProps {
    data: ResourceCategory[];
    isOpen: boolean;
    toggleSidebar: () => void;
}

const Sidebar: FC<SidebarProps> = ({ data, isOpen, toggleSidebar }) => {
  const handleLinkClick = () => {
    if (isOpen) {
      toggleSidebar();
    }
  };

  return (
    <Sheet
      open={isOpen}
      onOpenChange={(open) => {
        if (!open && isOpen) {
          toggleSidebar();
        }
      }}
    >
      <SheetContent
        side="right"
        showCloseButton={false}
        className="w-80 max-w-[88vw] gap-0 rounded-l-2xl p-0 sm:max-w-sm"
      >
        <SheetDescription className="sr-only">Site navigation and table of contents</SheetDescription>
        <ScrollArea className="h-full">
          <div className="p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                  <Icon name="Shield" className="size-4" />
                </span>
                <SheetTitle className="text-lg font-bold tracking-tight">Menu</SheetTitle>
              </div>
              <SheetClose asChild>
                <Button variant="ghost" size="icon-sm" className="shrink-0 rounded-full" aria-label="Close menu">
                  <Icon name="X" size={20} />
                </Button>
              </SheetClose>
            </div>
            <Separator className="my-5" />
            <TableOfContents data={data} onLinkClick={handleLinkClick} />
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
};

export default Sidebar;
