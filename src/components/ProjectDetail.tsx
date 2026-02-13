import { Project } from '@/types/project';
import { StatusBadge } from './StatusBadge';

interface ProjectDetailProps {
 project: Project | null;
 onClose: () => void;
}

export const ProjectDetail = ({ project, onClose }: ProjectDetailProps) => {
 if (!project) return null;

 return (
  <div className={`fixed inset-y-0 right-0 w-full sm:w-[500px] bg-[var(--card)] shadow-[-20px_0_60px_-15px_rgba(0,0,0,0.1)] z-50 flex flex-col transition-transform duration-500 ease-in-out border-l border-[var(--border-subtle)] ${project ? 'translate-x-0' : 'translate-x-full'}`}>
   <div className="flex items-center justify-between px-6 md:px-10 py-6 md:py-8 border-b border-[var(--border-subtle)]">
    <div className="flex flex-col gap-1">
     <p className="text-[var(--text-muted)] text-[10px] font-black uppercase tracking-[0.2em]">Project Overview</p>
     <h2 className="text-xl md:text-2xl font-black tracking-tighter uppercase text-[var(--text-main)]">Details</h2>
    </div>
    <button
     onClick={onClose}
     className="p-2 md:p-3 hover:bg-[var(--input-bg)] rounded-full transition-colors group"
     aria-label="Close panel"
    >
     <span className="material-symbols-outlined text-[var(--text-muted)] group-hover:text-[var(--text-main)] transition-colors">close</span>
    </button>
   </div>

   <div className="flex-1 overflow-y-auto px-6 md:px-10 py-8 md:py-12 space-y-8 md:space-y-12">
    <section>
     <label className="text-[10px] font-black text-[var(--text-muted)] uppercase tracking-[0.2em] block mb-2 md:mb-3">Identification</label>
     <h3 className="text-2xl md:text-3xl font-black text-[var(--text-main)] leading-[1.1] tracking-tighter uppercase">{project.name}</h3>
     <p className="text-[var(--text-main)] opacity-70 font-bold mt-2 text-base md:text-lg">{project.client}</p>
    </section>

    <section className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-10">
     <div>
      <label className="text-[10px] font-black text-[var(--text-muted)] uppercase tracking-[0.2em] block mb-3">Status</label>
      <StatusBadge status={project.status} />
     </div>
     <div>
      <label className="text-[10px] font-black text-[var(--text-muted)] uppercase tracking-[0.2em] block mb-3">Budget Allocation</label>
      <p className="text-lg md:text-xl font-black text-[var(--text-main)] tracking-tighter">{project.budget || 'UNDISCLOSED'}</p>
     </div>
    </section>

    <section className="pt-8 md:pt-10 border-t border-[var(--border-subtle)]">
     <label className="text-[10px] font-black text-[var(--text-muted)] uppercase tracking-[0.2em] block mb-4 md:mb-6">Schedule & Timeline</label>
     <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
      <div className="flex flex-col gap-1">
       <span className="text-[10px] font-bold text-[var(--text-muted)] uppercase">Initiated</span>
       <span className="text-sm font-black uppercase tracking-wider text-[var(--text-main)]">{project.startDate}</span>
      </div>
      <div className="hidden sm:block h-px flex-1 mx-6 bg-[var(--border-subtle)] relative">
       <span className="material-symbols-outlined absolute right-0 top-1/2 -translate-y-1/2 text-[10px] text-[var(--text-muted)] opacity-30">arrow_forward</span>
      </div>
      <div className="flex flex-col gap-1 sm:text-right">
       <span className="text-[10px] font-bold text-[var(--text-muted)] uppercase">Deadline</span>
       <span className="text-sm font-black uppercase tracking-wider text-[var(--text-main)]">{project.endDate || 'ONGOING'}</span>
      </div>
     </div>
    </section>

    <div className="bg-[var(--input-bg)] rounded-xl p-5 md:p-6 border border-[var(--border-subtle)]">
     <p className="text-[10px] text-[var(--text-muted)] font-bold leading-relaxed uppercase tracking-widest">
      Detailed resource planning for {project.name} is managed under the high-performance Flow protocol. All milestones are strictly tracked.
     </p>
    </div>
   </div>

   <div className="p-6 md:p-10 border-t border-[var(--border-subtle)] bg-[var(--card)]">
    <button
     onClick={onClose}
     className="w-full py-4 md:py-5 bg-primary text-white text-xs font-black rounded-lg hover:bg-black/90 transition-all active:scale-95 shadow-xl shadow-primary/10 uppercase tracking-[0.2em]"
    >
     Close Inspection
    </button>
   </div>
  </div>
 );
};
