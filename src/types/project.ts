export type ProjectStatus = 'Active' | 'On Hold' | 'Completed';

export interface Project {
 id: string;
 name: string;
 client: string;
 status: ProjectStatus;
 startDate: string;
 endDate: string | null;
 budget?: string | null; // Extra field
}
