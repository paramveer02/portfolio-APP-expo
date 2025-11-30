import { renderHook, act } from '@testing-library/react-native';
import { useStore } from '../lib/store';

describe('Store', () => {
  beforeEach(() => {
    // Reset store before each test
    useStore.setState({
      theme: 'light',
      filterTag: null,
    });
  });

  it('toggles theme', () => {
    const { result } = renderHook(() => useStore());

    expect(result.current.theme).toBe('light');

    act(() => {
      result.current.toggleTheme();
    });

    expect(result.current.theme).toBe('dark');

    act(() => {
      result.current.toggleTheme();
    });

    expect(result.current.theme).toBe('light');
  });

  it('sets filter tag', () => {
    const { result } = renderHook(() => useStore());

    expect(result.current.filterTag).toBe(null);

    act(() => {
      result.current.setFilterTag('React');
    });

    expect(result.current.filterTag).toBe('React');

    act(() => {
      result.current.setFilterTag(null);
    });

    expect(result.current.filterTag).toBe(null);
  });

  it('filters projects by tag', () => {
    const { result } = renderHook(() => useStore());

    const allProjects = result.current.projects;
    expect(allProjects.length).toBeGreaterThan(0);

    act(() => {
      result.current.setFilterTag('React');
    });

    const filtered = result.current.getFilteredProjects();
    expect(filtered.every(p => p.tags.includes('React'))).toBe(true);
  });

  it('adds contact submission', () => {
    const { result } = renderHook(() => useStore());

    const submission = {
      name: 'Test User',
      email: 'test@example.com',
      message: 'Test message',
    };

    act(() => {
      result.current.addContactSubmission(submission);
    });

    expect(result.current.contactSubmissions.length).toBe(1);
    expect(result.current.contactSubmissions[0].name).toBe('Test User');
    expect(result.current.contactSubmissions[0].email).toBe('test@example.com');
  });
});
