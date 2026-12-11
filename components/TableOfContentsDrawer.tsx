import { FC, useCallback, useState } from 'react';
import Sidebar from './Sidebar';
import FloatingTocButton from './FloatingTocButton';
import { ResourceCategory } from '@/types';

interface TableOfContentsDrawerProps {
    data: ResourceCategory[];
}

/**
 * Owns the sidebar open state locally so toggling the drawer never
 * re-renders App or the (hundreds of) resource cards below it.
 */
const TableOfContentsDrawer: FC<TableOfContentsDrawerProps> = ({ data }) => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleSidebar = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  return (
    <>
      <Sidebar data={data} isOpen={isOpen} toggleSidebar={toggleSidebar} />
      <FloatingTocButton toggleSidebar={toggleSidebar} isOpen={isOpen} />
    </>
  );
};

export default TableOfContentsDrawer;
