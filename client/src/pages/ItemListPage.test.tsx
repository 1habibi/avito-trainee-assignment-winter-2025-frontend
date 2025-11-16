import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ItemListPage } from './ItemListPage';
import { mockItems } from '@/test/mockData';

const mockNavigate = vi.fn();

vi.mock('react-router', () => ({
  useNavigate: () => mockNavigate,
}));

const mockQueryData = mockItems;
const mockIsLoading = false;

vi.mock('@tanstack/react-query', () => ({
  useQuery: vi.fn(() => ({
    data: mockQueryData,
    isLoading: mockIsLoading,
  })),
  QueryClient: vi.fn(),
  QueryClientProvider: ({ children }: { children: React.ReactNode }) => children,
}));

function TestWrapper({ children }: { children: React.ReactNode }) {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  });

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}

describe('ItemListPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('Базовая функциональность', () => {
    it('должен рендериться без ошибок', () => {
      expect(() => {
        render(
          <TestWrapper>
            <ItemListPage />
          </TestWrapper>
        );
      }).not.toThrow();
    });

    it('должен рендерить заголовок страницы', () => {
      render(
        <TestWrapper>
          <ItemListPage />
        </TestWrapper>
      );

      expect(screen.getByText('Список объявлений')).toBeInTheDocument();
    });

    it('должен рендерить список объявлений', () => {
      render(
        <TestWrapper>
          <ItemListPage />
        </TestWrapper>
      );

      expect(screen.getByText('Квартира в центре')).toBeInTheDocument();
      expect(screen.getByText('Toyota Camry')).toBeInTheDocument();
      expect(screen.getByText('Ремонт квартир')).toBeInTheDocument();
    });
  });
});
