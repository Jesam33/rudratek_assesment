import { ProjectStatus } from '@/types/project';

interface StatusBadgeProps {
  status: ProjectStatus;
}

export const StatusBadge = ({ status }: StatusBadgeProps) => {
  const getStatusStyles = (status: ProjectStatus) => {
    switch (status) {
      case 'Active':
        // High contrast: Black on light mode, White on dark mode
        return 'bg-[#141414] text-white border-transparent dark:bg-[#f7f7f7] dark:text-[#141414]';
      case 'On Hold':
        return 'bg-[var(--input-bg)] text-[var(--text-muted)] border-[var(--border-subtle)]';
      case 'Completed':
        return 'border-2 border-[#141414] text-[#141414] dark:border-[#f7f7f7] dark:text-[#f7f7f7] bg-transparent';
      default:
        return 'border border-[var(--border-subtle)] text-[var(--text-muted)] bg-transparent';
    }
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[9px] md:text-[10px] font-black uppercase tracking-wider transition-colors duration-300 border ${getStatusStyles(status)}`}>
      {status === 'Active' ? 'In Progress' : status}
    </span>
  );
};
