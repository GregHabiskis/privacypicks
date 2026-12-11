import { FC, memo, useState } from 'react';
import { Icon } from './icons';
import { ResourceCategory, SourceType } from '@/types';
import ImageWithPlaceholder from './ImageWithPlaceholder';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

const sortTags = (tags: string[]): string[] => {
  const order: { [key: string]: number } = {
    // Source Availability
    'Open Source': 1,
    'Proprietary': 2,

    // Price
    'Free': 10,
    'Free Tier': 11,
    'Paid': 12,

    // Platforms
    'Android': 20,
    'iOS': 21,
    'Windows': 22,
    'Mac': 23,
    'Linux': 24,
    'Google Chrome': 25,
    'Firefox': 26,
    'Chromium': 27,
    'Gecko': 28,
    'Web Extension': 29,
    'Hardware': 30,
  };

  return [...tags].sort((a, b) => {
    const orderA = order[a] || 100; // Others get a high number
    const orderB = order[b] || 100;

    if (orderA !== orderB) {
      return orderA - orderB;
    }

    // If same order value (e.g., both are 'other'), sort alphabetically
    return a.localeCompare(b);
  });
};

const SourceIcon: FC<{ type: SourceType }> = ({ type }) => {
    switch (type) {
        case 'github':
        case 'gitlab':
            return <Icon name="GitHub" size={16} />;
        case 'youtube':
            return <Icon name="Youtube" size={16} />;
        case 'playstore':
            return <Icon name="Play" size={16} />;
        case 'appstore':
            return <Icon name="ShoppingBag" size={16} />;
        case 'fdroid':
            return <Icon name="Package" size={16} />;
        case 'chrome':
            return <Icon name="Chrome" size={16} />;
        case 'firefox':
            return <Icon name="Globe" size={16} />;
        default:
            return <Icon name="ExternalLink" size={16} />;
    }
}

interface ResourceSectionProps {
    category: ResourceCategory;
    selectedTags: string[];
    onTagClick: (tag: string) => void;
}

const ResourceSection: FC<ResourceSectionProps> = ({ category, selectedTags, onTagClick }) => {
  const [expandedTagCards, setExpandedTagCards] = useState<ReadonlySet<number>>(new Set());
  const toggleTagsExpanded = (imgId: number) => {
    setExpandedTagCards((prev) => {
      const next = new Set(prev);
      if (next.has(imgId)) {
        next.delete(imgId);
      } else {
        next.add(imgId);
      }
      return next;
    });
  };

  const getOptimizedIconUrl = (url?: string, name?: string, size: number = 55) => {
      if (!url) {
          return `https://api.dicebear.com/8.x/shapes/svg?seed=${encodeURIComponent(name || 'default-seed')}`;
      }
      if (url.startsWith('https://cdn.jsdelivr.net/gh/')) {
          const requestSize = Math.round(size * 2); // Request 2x size for retina displays
          return `${url}?w=${requestSize}&h=${requestSize}&fit=cover&q=85&f=auto`;
      }
      return url;
  };

  const toolCount = category.subCategories.reduce((count, sub) => count + sub.links.length, 0);
  const recommendedCount = category.subCategories.reduce(
    (count, sub) => count + sub.links.filter((link) => link.recommended).length,
    0
  );

  return (
    <section id={category.id} className="mb-16 scroll-mt-24 sm:mb-20">
      <header className="flex flex-wrap items-center gap-x-4 gap-y-3">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-sm sm:size-14">
          <Icon name={category.icon} className="size-6 sm:size-7" />
        </div>
        <h2 className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl">{category.title}</h2>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary" className="rounded-full px-2.5 py-1 font-semibold tabular-nums">
            {toolCount} {toolCount === 1 ? 'tool' : 'tools'}
          </Badge>
          {recommendedCount > 0 && (
            <Badge
              variant="outline"
              className="rounded-full border-amber-400/70 bg-amber-400/15 px-2.5 py-1 font-semibold text-amber-700 dark:text-amber-300"
            >
              {recommendedCount} recommended
            </Badge>
          )}
        </div>
        <Separator className="hidden min-w-10 flex-1 md:block" aria-hidden="true" />
      </header>

      {category.id === 'operating-systems' && (
        <div className="mt-6 max-w-3xl rounded-r-2xl border-l-4 border-primary bg-card p-5 shadow-sm sm:p-6">
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-[15px]">Linux is not a standalone operating system—it's a kernel, the core of an operating system. The ones mentioned below are called Linux distributions (or “distros” for short). I chose these specifically for their beginner-friendly nature and strong privacy and security practices out of the box. Not every Linux distro is created equal, but almost all guarantee better privacy, digital control, and open-source values than Windows or macOS.</p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                If you want to learn more about other distros, you can use <a href="https://distrochooser.de/" className="font-semibold text-primary underline-offset-4 hover:underline" target="_blank" rel="noopener noreferrer">Distrochooser</a> to help you find the one that makes the most sense for you.
            </p>
        </div>
      )}

      {category.subCategories.map((sub) => (
        <div key={sub.id} id={sub.id} className="mt-10 scroll-mt-24 sm:mt-12">
            <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-3 sm:mb-6">
                <div className="flex shrink-0 -space-x-3" aria-hidden="true">
                    {(() => {
                        const icons = sub.icon.slice(0, 3);

                        const tileClasses =
                          'size-11 overflow-hidden rounded-xl border-2 border-background bg-card shadow-sm transition-transform duration-300 hover:-translate-y-0.5 sm:size-12';

                        const renderIcon = (url: string) => (
                          <ImageWithPlaceholder
                            src={getOptimizedIconUrl(url, sub.title, 48)}
                            alt={`${sub.title} icon`}
                            className="size-full object-cover"
                            wrapperClassName="size-full"
                            width="48"
                            height="48"
                          />
                        );

                        if (icons.length === 0) {
                            return (
                                <div className={`${tileClasses} flex items-center justify-center`}>
                                    <Icon name="HelpCircle" size={20} className="text-primary" />
                                </div>
                            );
                        }

                        return icons.map((url, index) => (
                          <div
                            key={`${url}-${index}`}
                            className={`${tileClasses} ${
                              index === 0 ? '-rotate-6' : index === 2 ? 'rotate-6' : 'z-10 scale-105 shadow-md'
                            }`}
                            style={{ zIndex: index === 1 ? 2 : index }}
                          >
                              {renderIcon(url)}
                          </div>
                        ));
                    })()}
                </div>
                <h3 className="text-xl font-bold leading-tight tracking-tight sm:text-2xl">
                    {sub.title}
                 </h3>
                 <Badge variant="secondary" className="rounded-full px-2.5 py-1 font-semibold tabular-nums">
                    {sub.links.length} {sub.links.length === 1 ? 'tool' : 'tools'}
                 </Badge>
                 <Separator className="hidden min-w-10 flex-1 md:block" aria-hidden="true" />
            </div>

            {sub.links.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
                {sub.links.map((link) => {
                    const websiteUrl = link.sources.find(s => s.type === 'website')?.url || link.sources[0]?.url || '#';

                    const sourceOrder = ['playstore', 'appstore', 'fdroid', 'github', 'gitlab', 'youtube', 'chrome', 'firefox'];

                    const sortedSourceLinks = link.sources
                        .filter(s => s.type !== 'website' && s.url !== websiteUrl)
                        .sort((a, b) => {
                            const indexA = sourceOrder.indexOf(a.type);
                            const indexB = sourceOrder.indexOf(b.type);
                            if (indexA === -1 && indexB === -1) return 0;
                            if (indexA === -1) return 1;
                            if (indexB === -1) return -1;
                            return indexA - indexB;
                        });

                    const iconSrc = getOptimizedIconUrl(link.customIcon, link.name, 55);

                    const sortedTags = sortTags(link.tags);
                    const isTagsExpanded = expandedTagCards.has(link.imgId);
                    const remaining = sortedTags.length - 3;
                    const visibleTags = isTagsExpanded ? sortedTags : sortedTags.slice(0, 3);

                    return (
                        <Card
                          key={link.imgId}
                          className={`group h-full gap-0 overflow-hidden rounded-2xl py-0 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_16px_36px_-16px_rgba(86,119,231,0.45)] focus-within:border-primary/50 focus-within:shadow-md ${
                            link.recommended ? 'border-primary/40 ring-1 ring-primary/15' : ''
                          }`}
                        >
                          <CardContent className="flex flex-1 flex-col p-5">
                            <div className="flex items-start gap-3.5">
                                <a
                                    href={websiteUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group/icon shrink-0 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
                                >
                                    <ImageWithPlaceholder
                                        src={iconSrc}
                                        alt={`${link.name} logo`}
                                        className="size-full object-cover"
                                        wrapperClassName="size-12 rounded-xl border border-border bg-muted transition-colors duration-300 group-hover/icon:border-primary/60 sm:size-[52px]"
                                        width="55"
                                        height="55"
                                    />
                                </a>
                                <div className="min-w-0 flex-1">
                                    <a
                                        href={websiteUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group/name inline-flex max-w-full items-start gap-1.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
                                    >
                                        <span className="text-lg font-bold leading-snug transition-colors group-hover/name:text-primary sm:text-xl">
                                            {link.name}
                                        </span>
                                    </a>
                                    <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                                        {link.recommended && (
                                          <Badge
                                            variant="outline"
                                            className="h-8 rounded-full border-amber-400/70 bg-amber-400/15 px-2.5 font-semibold text-amber-700 dark:text-amber-300"
                                          >
                                            Recommended
                                          </Badge>
                                        )}
                                        {sortedSourceLinks.map(source => (
                                            <a
                                              key={source.url}
                                              href={source.url}
                                              target="_blank"
                                              rel="noopener noreferrer"
                                              aria-label={`${link.name} on ${source.type}`}
                                              className="inline-flex size-8 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-accent hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
                                            >
                                                <SourceIcon type={source.type} />
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <p
                                className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground [&_a]:font-semibold [&_a]:text-primary [&_a:hover]:underline"
                                dangerouslySetInnerHTML={{ __html: link.description }}
                            />
                            <div className="mt-5">
                              <Separator />
                              <div className="flex flex-wrap gap-1.5 pt-3.5">
                                  {visibleTags.map((tag) => {
                                  const isSelected = selectedTags.includes(tag);
                                  return (
                                      <Button
                                      key={tag}
                                      type="button"
                                      size="xs"
                                      variant={isSelected ? 'default' : 'secondary'}
                                      aria-pressed={isSelected}
                                      onClick={() => onTagClick(tag)}
                                      className={`h-6 rounded-full px-2.5 text-[11px] font-medium ${isSelected ? '' : 'bg-accent text-accent-foreground hover:bg-accent/70'}`}
                                      >
                                      {tag}
                                      </Button>
                                  )
                                  })}
                                  {remaining > 0 && (
                                    <Button
                                      type="button"
                                      size="xs"
                                      variant="outline"
                                      aria-expanded={isTagsExpanded}
                                      aria-label={isTagsExpanded ? `Show fewer tags for ${link.name}` : `Show ${remaining} more tags for ${link.name}`}
                                      onClick={() => toggleTagsExpanded(link.imgId)}
                                      className="h-6 rounded-full border-2 border-dashed border-muted-foreground/50 bg-transparent px-2.5 text-[11px] font-medium text-muted-foreground shadow-none hover:border-primary hover:bg-transparent hover:text-primary"
                                    >
                                      {isTagsExpanded ? 'Show less' : `+${remaining} more`}
                                    </Button>
                                  )}
                               </div>
                            </div>
                          </CardContent>
                        </Card>
                    )
                })}
                 </div>
            ) : (
                <Card className="rounded-2xl border-dashed py-0 shadow-none">
                    <CardContent className="flex flex-col items-center px-6 py-10 text-center text-muted-foreground">
                        <span className="flex size-11 items-center justify-center rounded-full bg-muted">
                          <Icon name="Coffee" className="size-5" />
                        </span>
                        <p className="mt-3 text-sm font-medium">Resources coming soon!</p>
                    </CardContent>
                </Card>
            )}
        </div>
      ))}
    </section>
  );
};

export default memo(ResourceSection);
