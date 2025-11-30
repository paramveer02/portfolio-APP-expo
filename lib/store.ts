import { create } from 'zustand';
import { projects, Project } from '../data/projects';

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  message: string;
  timestamp: number;
}

interface AppStore {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  projects: Project[];
  filterTag: string | null;
  setFilterTag: (tag: string | null) => void;
  getFilteredProjects: () => Project[];
  contactSubmissions: ContactSubmission[];
  addContactSubmission: (submission: Omit<ContactSubmission, 'id' | 'timestamp'>) => void;
}

export const useStore = create<AppStore>((set, get) => ({
  theme: 'light',
  toggleTheme: () => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
  
  projects,
  filterTag: null,
  setFilterTag: (tag) => set({ filterTag: tag }),
  getFilteredProjects: () => {
    const { projects, filterTag } = get();
    if (!filterTag) return projects;
    return projects.filter(project => project.tags.includes(filterTag));
  },
  
  contactSubmissions: [],
  addContactSubmission: (submission) => {
    const newSubmission: ContactSubmission = {
      ...submission,
      id: Date.now().toString(),
      timestamp: Date.now(),
    };
    set((state) => ({
      contactSubmissions: [...state.contactSubmissions, newSubmission],
    }));
  },
}));
