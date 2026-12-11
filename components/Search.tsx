import { FC, memo, useMemo } from 'react';
import { Icon } from './icons';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';

const customTagOrder = [
  'Open Source',
'Free',
'Free Tier',
'Android',
'iOS',
'Windows',
'Mac',
'Linux',
'Google Chrome',
'Firefox',
'Chromium',
'Gecko',
'Hardware',
'Web Extension',
];

interface SearchProps {
  allTags: string[];
  selectedTags: string[];
  onTagClick: (tag: string) => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
  isSearchVisible: boolean;
}

const Search: FC<SearchProps> = ({ allTags, selectedTags, onTagClick, searchTerm, onSearchChange, isSearchVisible }) => {

  const sortedTags = useMemo(() => {
    return [...allTags].sort((a, b) => {
      const indexA = customTagOrder.indexOf(a);
      const indexB = customTagOrder.indexOf(b);

      if (indexA > -1 && indexB > -1) {
        return indexA - indexB;
      }
      if (indexA > -1) {
        return -1;
      }
      if (indexB > -1) {
        return 1;
      }
      return a.localeCompare(b);
    });
  }, [allTags]);

  const sectionClasses = `
  gap-0 overflow-hidden rounded-2xl p-4 shadow-xl transition-all duration-500 ease-in-out sm:p-5
  ${isSearchVisible
    ? 'max-h-[calc(100dvh-6rem)] overflow-y-auto opacity-100'
    : 'pointer-events-none max-h-0 border-none p-0 opacity-0'
  }
  `;

  return (
    <div className="pointer-events-none fixed inset-x-0 top-[4.5rem] z-30">
    <div className="pointer-events-auto mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <Card
    id="search"
    className={sectionClasses}
    onClick={(e) => e.stopPropagation()}
    >
    <div className="relative">
    <Input
    type="text"
    value={searchTerm}
    onChange={(e) => onSearchChange(e.target.value)}
    placeholder="Search by name or description..."
    className="h-11 rounded-full bg-muted pr-4 pl-11 text-sm sm:text-base"
    />
    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
    <Icon name="Search" className="h-5 w-5 text-muted-foreground" />
    </div>
    </div>

    <div className="scrollbar-on-hover mt-4 flex max-h-44 flex-wrap gap-1.5 overflow-y-auto pr-1 sm:max-h-40">
    {sortedTags.map(tag => {
      const isSelected = selectedTags.includes(tag);
      return (
        <Button
        key={tag}
        type="button"
        onClick={() => onTagClick(tag)}
        variant={isSelected ? 'default' : 'outline'}
        size="sm"
        aria-pressed={isSelected}
        className={`h-8 shrink-0 rounded-full px-3 text-xs ${isSelected ? '' : 'text-muted-foreground hover:text-accent-foreground'}`}
        >
        {tag}
        </Button>
      );
    })}
    </div>

    {selectedTags.length > 0 && (
      <div className="mt-4">
      <Separator className="mb-3" />
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
      <h4 className="text-sm font-semibold text-muted-foreground">Active Filters:</h4>
      <div className="flex flex-wrap gap-1.5">
      {selectedTags.map(tag => (
        <Button
        key={tag}
        type="button"
        size="sm"
        onClick={() => onTagClick(tag)}
        className="h-7 gap-1.5 rounded-full px-2.5 text-xs"
        aria-label={`Remove ${tag} filter`}
        >
        <span>{tag}</span>
        <Icon name="X" size={14} />
        </Button>
      ))}
      </div>
      </div>
      </div>
    )}
    </Card>
    </div>
    </div>
  );
};

export default memo(Search);
