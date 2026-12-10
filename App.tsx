import React, { useState, useEffect, useMemo, FC } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import ResourceSection from './components/ResourceSection';
import Search from './components/Search';
import Footer from './components/Footer';
import FloatingTocButton from './components/FloatingTocButton';
import ScrollToTopButton from './components/ScrollToTopButton';
import { RESOURCES_DATA } from './constants';
import { Theme } from './types';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Icon } from './components/icons';

const App: FC = () => {
  const [theme, setTheme] = useState<Theme>('light');
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [isSearchVisible, setIsSearchVisible] = useState<boolean>(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as Theme | null;
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (savedTheme) {
      setTheme(savedTheme);
    } else if (prefersDark) {
      setTheme('dark');
    }
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.style.setProperty('color-scheme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.style.setProperty('color-scheme', 'light');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const toggleSearch = () => {
    setIsSearchVisible(prev => !prev);
  };

  const closeSearch = () => {
    setIsSearchVisible(false);
  };

  const handleTagClick = (tag: string) => {
    setSelectedTags(prevTags => {
      if (prevTags.includes(tag)) {
        return prevTags.filter(t => t !== tag);
      } else {
        return [...prevTags, tag];
      }
    });
  };

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    RESOURCES_DATA.forEach(category => {
      category.subCategories.forEach(sub => {
        sub.links.forEach(link => {
          link.tags.forEach(tag => tags.add(tag));
        });
      });
    });
    return Array.from(tags).sort();
  }, []);

  const filteredResources = useMemo(() => {
    const lowerCaseSearchTerm = searchTerm.toLowerCase();

    let resources = RESOURCES_DATA;

    if (selectedTags.length > 0) {
      resources = resources.map(category => ({
        ...category,
        subCategories: category.subCategories.map(sub => ({
          ...sub,
          links: sub.links.filter(link =>
          selectedTags.every(tag => link.tags.includes(tag))
          )
        })).filter(sub => sub.links.length > 0)
      })).filter(category => category.subCategories.length > 0);
    }

    if (lowerCaseSearchTerm) {
      resources = resources.map(category => ({
        ...category,
        subCategories: category.subCategories.map(sub => ({
          ...sub,
          links: sub.links.filter(link =>
          link.name.toLowerCase().includes(lowerCaseSearchTerm) ||
          link.description.toLowerCase().includes(lowerCaseSearchTerm)
          )
        })).filter(sub => sub.links.length > 0)
      })).filter(category => category.subCategories.length > 0);
    }

    return resources;
  }, [selectedTags, searchTerm]);


  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
    <Navbar theme={theme} toggleTheme={toggleTheme} toggleSearch={toggleSearch} isSearchVisible={isSearchVisible} />
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
    <Sidebar data={RESOURCES_DATA} isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
    <main className="min-w-0 relative">
    <Search
    isSearchVisible={isSearchVisible}
    allTags={allTags}
    selectedTags={selectedTags}
    onTagClick={handleTagClick}
    searchTerm={searchTerm}
    onSearchChange={setSearchTerm}
    />
    <div onClick={closeSearch}>
    {filteredResources.length > 0 ? filteredResources.map((category) => (
      <ResourceSection
      key={category.id}
      category={category}
      selectedTags={selectedTags}
      onTagClick={handleTagClick}
      />
    )) : (
      <Card className="rounded-2xl border-dashed py-0 shadow-none">
        <CardContent className="flex flex-col items-center px-6 py-12 text-center">
          <span className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <Icon name="Search" className="size-5" />
          </span>
          <p className="mt-4 text-base font-bold text-foreground">No tools match your search</p>
          <p className="mt-1 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Try a different search term, or clear the active filters to see everything again.
          </p>
          <Button
            type="button"
            className="mt-5 rounded-full"
            onClick={(e) => {
              e.stopPropagation();
              setSearchTerm('');
              setSelectedTags([]);
            }}
          >
            Clear search &amp; filters
          </Button>
        </CardContent>
      </Card>
    )}
    </div>
    </main>
    </div>
    <Footer />
    <FloatingTocButton toggleSidebar={toggleSidebar} isOpen={isSidebarOpen} />
    <ScrollToTopButton />
    </div>
  );
};

export default App;
