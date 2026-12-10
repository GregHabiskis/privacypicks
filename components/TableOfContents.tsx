import { FC, MouseEvent } from 'react';
import { Icon } from './icons';
import { ResourceCategory } from '@/types';
import { Badge } from '@/components/ui/badge';

interface TableOfContentsProps {
    data: ResourceCategory[];
    onLinkClick?: () => void;
}

const focusRing =
  'rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60';

const TableOfContents: FC<TableOfContentsProps> = ({ data, onLinkClick }) => {
  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    if (onLinkClick) {
      onLinkClick();
    }
  };

  return (
    <nav>
      <ul className="space-y-1">
        <li>
          <a
            href="#search"
            onClick={(e) => handleLinkClick(e, '#search')}
            className={`flex items-center gap-3 rounded-xl bg-accent px-3 py-2.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/70 ${focusRing}`}
          >
            <Icon name="Search" size={16} />
            <span>Search &amp; Filter</span>
          </a>
        </li>
        {data.map((category) => {
          const toolCount = category.subCategories.reduce(
            (count, sub) => count + sub.links.length,
            0
          );
          return (
          <li key={category.id} className="pt-3">
            <a
                href={`#${category.id}`}
                onClick={(e) => handleLinkClick(e, `#${category.id}`)}
                className={`group flex items-center gap-3 px-2 py-2 font-semibold text-foreground transition-colors hover:text-primary ${focusRing}`}
            >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-colors group-hover:bg-accent group-hover:text-primary">
                  <Icon name={category.icon} size={16} />
                </span>
                <span className="min-w-0 flex-1 text-[15px] leading-tight">{category.title}</span>
                <Badge variant="secondary" className="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold tabular-nums">
                  {toolCount}
                </Badge>
            </a>
            {category.subCategories && category.subCategories.length > 0 && (
                <ul className="mt-1 ml-[1.65rem] space-y-0.5 border-l border-border pl-3">
                  {category.subCategories.map((sub) => (
                    <li key={sub.id}>
                      <a
                        href={`#${sub.id}`}
                        onClick={(e) => handleLinkClick(e, `#${sub.id}`)}
                        className={`group flex items-center gap-2.5 px-2 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground ${focusRing}`}
                      >
                        <span className="shrink-0 text-muted-foreground transition-colors group-hover:text-primary">
                          <Icon name={sub.sidebarIcon} size={14} />
                        </span>
                        <span className="min-w-0 flex-1 leading-snug">{sub.title}</span>
                        <span className="shrink-0 text-xs tabular-nums text-muted-foreground/80">
                          {sub.links.length}
                        </span>
                      </a>
                    </li>
                  ))}
                 </ul>
              )}
          </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default TableOfContents;
