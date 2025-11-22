import { Code, Bug, Megaphone, PenTool, type LucideIcon, type LucideProps } from "lucide-react";
import type { TaskCategory } from '@/lib/types';

export const Icons = {
  logo: (props: LucideProps) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M7 7h10v10H7z" />
      <path d="M3 3h18v18H3z" />
      <path d="M12 3v18" />
      <path d="M3 12h18" />
    </svg>
  ),
  categories: {
    'Social Media': Megaphone,
    'AI Annotation': PenTool,
    'Development': Code,
    'Bug Bounty': Bug,
  } as Record<TaskCategory, LucideIcon>
};
