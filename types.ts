export type IconName =
  | 'BookOpen'
  | 'Calendar'
  | 'ChevronUp'
  | 'Chrome'
  | 'Cloud'
  | 'Coffee'
  | 'Cpu'
  | 'DollarSign'
  | 'DownloadCloud'
  | 'Edit'
  | 'Edit3'
  | 'ExternalLink'
  | 'GitHub'
  | 'Globe'
  | 'Grid'
  | 'HardDrive'
  | 'Heart'
  | 'HelpCircle'
  | 'Home'
  | 'Image'
  | 'Inbox'
  | 'Key'
  | 'Link'
  | 'Link2'
  | 'Lock'
  | 'Mail'
  | 'MapPin'
  | 'Menu'
  | 'MessageCircle'
  | 'MessageSquare'
  | 'Mic'
  | 'Monitor'
  | 'Moon'
  | 'Package'
  | 'Play'
  | 'PlayCircle'
  | 'Reddit'
  | 'Search'
  | 'Server'
  | 'Share2'
  | 'Shield'
  | 'ShoppingBag'
  | 'Smartphone'
  | 'Star'
  | 'Sun'
  | 'Tool'
  | 'Type'
  | 'Users'
  | 'WifiOff'
  | 'X'
  | 'Youtube';

export type SourceType = 'website' | 'github' | 'gitlab' | 'playstore' | 'fdroid' | 'chrome' | 'firefox' | 'appstore' | 'youtube';

export interface SourceLink {
  type: SourceType;
  url: string;
}

export interface ResourceLink {
  name: string;
  sources: SourceLink[];
  imgId: number;
  description: string;
  tags: string[];
  customIcon?: string;
  recommended?: boolean;
}

export interface ResourceSubCategory {
  id: string;
  title: string;
  icon: string[];
  sidebarIcon: IconName;
  links: ResourceLink[];
}

export interface ResourceCategory {
  id: string;
  title: string;
  icon: IconName;
  subCategories: ResourceSubCategory[];
}

export type Theme = 'light' | 'dark';
