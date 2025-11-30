import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { ProjectCard } from '../components/ProjectCard';
import { Project } from '../data/projects';

// Mock expo-router
jest.mock('expo-router', () => ({
  useRouter: () => ({
    push: jest.fn(),
  }),
}));

const mockProject: Project = {
  id: '1',
  title: 'Test Project',
  description: 'Test description',
  fullDescription: 'Full test description',
  tags: ['React', 'TypeScript'],
  images: ['https://picsum.photos/400/300?random=1'],
  githubUrl: 'https://github.com',
  featured: true,
};

describe('ProjectCard', () => {
  it('renders project title and description', () => {
    const { getByText } = render(<ProjectCard project={mockProject} />);
    
    expect(getByText('Test Project')).toBeTruthy();
    expect(getByText('Test description')).toBeTruthy();
  });

  it('renders tags', () => {
    const { getByText } = render(<ProjectCard project={mockProject} />);
    
    expect(getByText('React')).toBeTruthy();
    expect(getByText('TypeScript')).toBeTruthy();
  });

  it('handles press event', () => {
    const { getByText } = render(<ProjectCard project={mockProject} />);
    const card = getByText('Test Project').parent?.parent?.parent;
    
    if (card) {
      fireEvent.press(card);
    }
  });
});
