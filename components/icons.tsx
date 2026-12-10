import React, { FC } from 'react';
import {
  BookOpen,
  Calendar,
  ChevronUp,
  CircleHelp,
  CirclePlay,
  Cloud,
  CloudDownload,
  Coffee,
  Cpu,
  DollarSign,
  ExternalLink,
  Globe,
  HardDrive,
  Heart,
  Home,
  Image as ImageIcon,
  Inbox,
  Key,
  LayoutGrid,
  Link,
  Link2,
  Lock,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  MessageSquare,
  Mic,
  Monitor,
  Moon,
  Package,
  Pencil,
  PenLine,
  Play,
  Search,
  Server,
  Share2,
  Shield,
  ShoppingBag,
  Smartphone,
  Star,
  Sun,
  Type,
  Users,
  WifiOff,
  Wrench,
  X,
  type LucideProps,
} from 'lucide-react';
import { IconName } from '@/types';

interface IconProps extends Omit<React.SVGAttributes<SVGElement>, 'name'> {
  name: IconName;
  size?: string | number;
  color?: string;
}

// Lucide no longer ships brand icons; these Feather-style stroke icons keep
// the same size/className API as the Lucide components used everywhere else.
const createBrandIcon = (children: React.ReactNode): FC<LucideProps> => {
  const BrandIcon: FC<LucideProps> = ({ size = 24, className, color, strokeWidth = 2, ...props }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color || 'currentColor'}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      {children}
    </svg>
  );
  return BrandIcon;
};

const GitHubIcon = createBrandIcon(
  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
);

const ChromeIcon = createBrandIcon(
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="M8.56 2.75c4.37 6 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32" />
  </>
);

const YoutubeIcon = createBrandIcon(
  <>
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </>
);

const iconMap: Record<IconName, FC<LucideProps>> = {
  BookOpen,
  Calendar,
  ChevronUp,
  Chrome: ChromeIcon,
  Cloud,
  Coffee,
  Cpu,
  DollarSign,
  DownloadCloud: CloudDownload,
  Edit: Pencil,
  Edit3: PenLine,
  ExternalLink,
  GitHub: GitHubIcon,
  Globe,
  Grid: LayoutGrid,
  HardDrive,
  Heart,
  HelpCircle: CircleHelp,
  Home,
  Image: ImageIcon,
  Inbox,
  Key,
  Link,
  Link2,
  Lock,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  MessageSquare,
  Mic,
  Monitor,
  Moon,
  Package,
  Play,
  PlayCircle: CirclePlay,
  Reddit: MessageSquare,
  Search,
  Server,
  Share2,
  Shield,
  ShoppingBag,
  Smartphone,
  Star,
  Sun,
  Tool: Wrench,
  Type,
  Users,
  WifiOff,
  X,
  Youtube: YoutubeIcon,
};

export const Icon: FC<IconProps> = ({ name, ...props }) => {
  const IconComponent = iconMap[name] || CircleHelp;
  return <IconComponent {...props} />;
};
