import { Project } from '@/types/project';
import { StatusBadge } from './StatusBadge';

interface ProjectTableProps {
  projects: Project[];
  totalProjectsCount: number;
  onSelectProject: (project: Project) => void;
  selectedProjectId?: string;
  onClearFilters?: () => void;
}

export const ProjectTable = ({
  projects,
  totalProjectsCount,
  onSelectProject,
  selectedProjectId,
  onClearFilters
}: ProjectTableProps) => {

  // Case 1: Database is completely empty
  if (totalProjectsCount === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 md:py-32 bg-[var(--card)] rounded-xl border border-[var(--border-subtle)] shadow-sm text-center px-6 transition-colors font-display">
        <div className="flex h-16 w-16 items-center justify-center bg-[var(--input-bg)] rounded-full mb-6">
          <span className="material-symbols-outlined text-3xl text-[var(--text-muted)]">folder_off</span>
        </div>
        <h3 className="text-[var(--text-main)] font-black text-xl md:text-2xl uppercase tracking-tighter">No Project Found</h3>
        <p className="text-[var(--text-muted)] text-sm md:text-base font-bold mt-2 max-w-xs mx-auto">
          Your workspace is currently empty. Start by creating your first high-performance project.
        </p>
        <button className="mt-8 px-8 py-3 bg-primary text-white text-[10px] font-black rounded-lg hover:opacity-90 transition-all active:scale-95 shadow-xl shadow-primary/10 uppercase tracking-widest">
          Initiate Project
        </button>
      </div>
    );
  }

  // Case 2: Filters returned no results
  if (projects.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 md:py-20 bg-[var(--card)] rounded-xl border border-[var(--border-subtle)] shadow-sm text-center px-6 transition-colors font-display">
        <div className="flex h-12 w-12 items-center justify-center bg-[var(--input-bg)] rounded-full mb-4">
          <span className="material-symbols-outlined text-2xl text-[var(--text-muted)]">search_off</span>
        </div>
        <p className="text-[var(--text-main)] font-black text-lg uppercase tracking-tight">System Search: Null</p>
        <p className="text-[var(--text-muted)] text-xs md:text-sm font-bold mt-1">No items match your sequence of filters.</p>
        {onClearFilters && (
          <button
            onClick={onClearFilters}
            className="mt-6 text-[10px] font-black text-primary border-b border-primary uppercase tracking-[0.2em] hover:opacity-70 transition-opacity"
          >
            Reset Sequence
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="bg-[var(--card)] rounded-xl border border-[var(--border-subtle)] overflow-hidden shadow-sm transition-colors font-display">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[700px] md:min-w-0">
          <thead>
            <tr className="bg-[var(--input-bg)] border-b border-[var(--border-subtle)]">
              <th className="px-4 md:px-6 py-4 md:py-5 text-[10px] font-black uppercase tracking-[0.1em] text-[var(--text-muted)]">Project Name</th>
              <th className="px-4 md:px-6 py-4 md:py-5 text-[10px] font-black uppercase tracking-[0.1em] text-[var(--text-muted)] hidden sm:table-cell">Client</th>
              <th className="px-4 md:px-6 py-4 md:py-5 text-[10px] font-black uppercase tracking-[0.1em] text-[var(--text-muted)]">Status</th>
              <th className="px-4 md:px-6 py-4 md:py-5 text-[10px] font-black uppercase tracking-[0.1em] text-[var(--text-muted)] hidden lg:table-cell">Start Date</th>
              <th className="px-4 md:px-6 py-4 md:py-5 text-[10px] font-black uppercase tracking-[0.1em] text-[var(--text-muted)] hidden xl:table-cell">End Date</th>
              <th className="px-4 md:px-6 py-4 md:py-5 text-[10px] font-black uppercase tracking-[0.1em] text-[var(--text-muted)] text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-subtle)]">
            {projects.map((project) => (
              <tr
                key={project.id}
                onClick={() => onSelectProject(project)}
                className={`group hover:bg-[var(--input-bg)] cursor-pointer transition-colors ${selectedProjectId === project.id ? 'bg-[var(--input-bg)]' : ''
                  }`}
              >
                <td className="px-4 md:px-6 py-4 md:py-5">
                  <div className="flex flex-col">
                    <span className="text-[var(--text-main)] font-bold text-sm md:text-base leading-tight">
                      {project.name}
                    </span>
                    <span className="text-[var(--text-muted)] text-[10px] md:text-xs font-semibold mt-1 sm:hidden">
                      {project.client}
                    </span>
                  </div>
                </td>
                <td className="px-4 md:px-6 py-4 md:py-5 text-[var(--text-main)] font-bold text-xs md:text-sm hidden sm:table-cell">
                  {project.client}
                </td>
                <td className="px-4 md:px-6 py-4 md:py-5">
                  <StatusBadge status={project.status} />
                </td>
                <td className="px-4 md:px-6 py-4 md:py-5 hidden lg:table-cell">
                  <span className="text-[var(--text-main)] text-[10px] font-black uppercase tracking-wider">
                    {project.startDate}
                  </span>
                </td>
                <td className="px-4 md:px-6 py-4 md:py-5 hidden xl:table-cell">
                  <span className="text-[var(--text-main)] text-[10px] font-black uppercase tracking-wider">
                    {project.endDate || 'Ongoing'}
                  </span>
                </td>
                <td className="px-4 md:px-6 py-4 md:py-5 text-right">
                  <button className="p-2 hover:bg-[var(--border-subtle)] rounded-lg transition-colors">
                    <span className="material-symbols-outlined text-[var(--text-muted)] group-hover:text-[var(--text-main)] transition-colors">more_vert</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between px-6 py-4 md:py-5 bg-[var(--card)] border-t border-[var(--border-subtle)] gap-4">
        <p className="text-[10px] md:text-xs font-bold text-[var(--text-muted)]">
          Showing <span className="text-[var(--text-main)]">{projects.length}</span> of <span className="text-[var(--text-main)]">{totalProjectsCount}</span> projects
        </p>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none px-4 py-2 text-[10px] font-black border border-[var(--border-subtle)] rounded-lg opacity-30 cursor-not-allowed uppercase tracking-wider text-[var(--text-main)]">
            Previous
          </button>
          <button className="flex-1 sm:flex-none px-4 py-2 text-[10px] font-black border border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition-all uppercase tracking-wider">
            Next
          </button>
        </div>
      </div>
    </div>
  );
};
