'use client';

import { useState, useMemo } from 'react';
import { Project, ProjectStatus } from '@/types/project';
import projectsData from '@/data/projects.json';
import { FilterBar } from '@/components/FilterBar';
import { ProjectTable } from '@/components/ProjectTable';
import { ProjectDetail } from '@/components/ProjectDetail';
import { ThemeToggle } from '@/components/ThemeToggle';

export default function Dashboard() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<ProjectStatus | 'All'>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects = projectsData as Project[];

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch =
        project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.client.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus = statusFilter === 'All' || project.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [searchQuery, statusFilter, projects]);

  const clearFilters = () => {
    setSearchQuery('');
    setStatusFilter('All');
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden transition-colors duration-300">
      {/* Global Header */}
      <header className="flex items-center justify-between whitespace-nowrap border-b border-[var(--border-subtle)] bg-[var(--header-bg)] px-4 md:px-8 lg:px-20 py-4 transition-colors z-30">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center bg-[var(--text-main)] text-[var(--background)] rounded transition-colors">
            <span className="material-symbols-outlined text-xl">account_tree</span>
          </div>
          <h2 className="text-[var(--text-main)] text-lg md:text-xl font-black leading-tight tracking-tighter uppercase">Flow</h2>
        </div>

        <div className="flex flex-1 justify-end gap-4 md:gap-12 items-center">
          <nav className="hidden lg:flex items-center gap-10">
            {['Dashboard', 'Team', 'Reports', 'Settings'].map((item) => (
              <a
                key={item}
                href="#"
                className={`text-sm font-bold tracking-wide transition-all ${item === 'Dashboard' ? 'text-[var(--text-main)]' : 'text-[var(--text-muted)] hover:text-[var(--text-main)] leading-tight'
                  }`}
              >
                {item}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2 md:gap-4">
            <ThemeToggle />
            <button className="hidden sm:flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg bg-[var(--input-bg)] hover:opacity-80 transition-all">
              <span className="material-symbols-outlined text-[var(--text-main)] text-xl">notifications</span>
            </button>
            <button className="hidden sm:flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg bg-[var(--input-bg)] hover:opacity-80 transition-all">
              <span className="material-symbols-outlined text-[var(--text-main)] text-xl">person</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex flex-col flex-1 px-4 md:px-8 lg:px-20 py-8 md:py-12 max-w-[1440px] mx-auto w-full">
        {/* Page Title & Action */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-12">
          <div className="flex flex-col gap-1">
            <p className="text-[var(--text-muted)] text-[10px] font-black uppercase tracking-[0.2em]">Workspace</p>
            <h1 className="text-[var(--text-main)] text-4xl md:text-6xl font-black leading-none tracking-tighter">Projects</h1>
          </div>
          <button className="flex w-full md:w-auto min-w-[160px] cursor-pointer items-center justify-center gap-2 rounded-lg h-12 md:h-14 px-6 md:px-8 bg-[var(--text-main)] text-[var(--background)] text-sm font-black leading-normal tracking-wider hover:opacity-90 transition-all active:scale-95 shadow-xl md:shadow-2xl shadow-black/10 transition-colors uppercase">
            <span className="material-symbols-outlined text-lg">add</span>
            <span>New Project</span>
          </button>
        </div>

        <FilterBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
        />

        <ProjectTable
          projects={filteredProjects}
          onSelectProject={setSelectedProject}
          selectedProjectId={selectedProject?.id}
          totalProjectsCount={projects.length}
          onClearFilters={clearFilters}
        />

        {/* Subtle Background Pattern */}
        <div className="fixed inset-0 pointer-events-none -z-10 opacity-[0.03] dark:opacity-[0.05]"
          style={{ backgroundImage: 'radial-gradient(currentColor 1px, transparent 1px)', backgroundSize: '32px 32px' }}
        />
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--border-subtle)] bg-[var(--header-bg)] py-8 md:py-12 px-4 md:px-8 lg:px-20 mt-12 mb-0 transition-colors">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8 text-center md:text-left">
          <div className="flex items-center gap-2 text-[var(--text-muted)]">
            <span className="material-symbols-outlined text-sm">copyright</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)]">2024 ProjectFlow Systems</span>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10">
            {['Privacy Policy', 'Security', 'Support'].map((link) => (
              <a key={link} href="#" className="text-[10px] font-black uppercase tracking-[0.15em] text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors">
                {link}
              </a>
            ))}
          </div>
        </div>
      </footer>

      {/* Detail Overlay */}
      <ProjectDetail
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Background Overlay */}
      {selectedProject && (
        <div
          className="fixed inset-0 bg-black/20 backdrop-blur-[4px] z-40 transition-opacity duration-300"
          onClick={() => setSelectedProject(null)}
        />
      )}
    </div>
  );
}
