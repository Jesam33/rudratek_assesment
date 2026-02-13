import { ProjectStatus } from '@/types/project';

interface FilterBarProps {
 searchQuery: string;
 setSearchQuery: (query: string) => void;
 statusFilter: ProjectStatus | 'All';
 setStatusFilter: (status: ProjectStatus | 'All') => void;
}

export const FilterBar = ({
 searchQuery,
 setSearchQuery,
 statusFilter,
 setStatusFilter,
}: FilterBarProps) => {
 return (
  <div className="bg-[var(--card)] border border-[var(--border-subtle)] rounded-xl p-3 md:p-4 mb-6 md:mb-8 flex flex-col md:flex-row gap-3 md:gap-4 items-center shadow-sm transition-colors duration-300">
   <div className="flex-1 w-full">
    <div className="flex w-full items-stretch rounded-lg h-10 md:h-12 bg-[var(--input-bg)]">
     <div className="text-[var(--text-muted)] flex items-center justify-center pl-3 md:pl-4">
      <span className="material-symbols-outlined shrink-0 text-lg md:text-xl">search</span>
     </div>
     <input
      type="text"
      placeholder="Search projects..."
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
      className="flex-1 border-none bg-transparent focus:ring-0 focus:outline-none px-3 md:px-4 text-sm font-medium placeholder:text-[var(--text-muted)] text-[var(--text-main)]"
     />
    </div>
   </div>

   <div className="flex gap-2 md:gap-3 w-full md:w-auto">
    <div className="relative flex-1 md:flex-none">
     <select
      value={statusFilter}
      onChange={(e) => setStatusFilter(e.target.value as ProjectStatus | 'All')}
      className="w-full md:w-40 h-10 md:h-12 flex items-center justify-between gap-x-4 rounded-lg bg-[var(--card)] border border-[var(--border-subtle)] px-3 md:px-4 text-xs md:text-sm font-bold appearance-none cursor-pointer focus:outline-none focus:border-primary/30 transition-all pr-8 md:pr-10 text-[var(--text-main)]"
     >
      <option value="All">All Statuses</option>
      <option value="Active">Active</option>
      <option value="On Hold">On Hold</option>
      <option value="Completed">Completed</option>
     </select>
     <span className="material-symbols-outlined absolute right-2 md:right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--text-muted)] text-base md:text-lg">
      filter_list
     </span>
    </div>
   </div>
  </div>
 );
};
