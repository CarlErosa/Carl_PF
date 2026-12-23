import {
  Award,
  Briefcase,
  FileText,
  FolderGit2,
  Home,
  Layers,
  Puzzle,
  Trophy,
} from 'lucide-react';
import { publishedPosts } from './posts';

export const navItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/projects', label: 'Projects', icon: FolderGit2 },
  { href: '/stack', label: 'Stack', icon: Layers },
  { href: '/experience', label: 'Experience', icon: Briefcase },
  { href: '/hackathons', label: 'Hackathons', icon: Trophy },
  { href: '/certifications', label: 'Certifications', icon: Award },
  { href: '/puzzles', label: 'Puzzles', icon: Puzzle, iconOnly: true },
  ...(publishedPosts.length > 0 ? [{ href: '/blog', label: 'Blog', icon: FileText }] : []),
];
