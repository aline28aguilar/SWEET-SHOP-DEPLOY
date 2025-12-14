import { describe, it, expect, vi, beforeEach } from 'vitest';
import { screen } from '@testing-library/react';
import { render, createMockSweet } from '../../test/testUtils';
import { SweetCard } from '../../components/sweets/SweetCard';
import { useAuthStore } from '../../store/authStore';
import * as sweetHooks from '../../hooks/useSweets';

// Mock hooks
vi.mock('../../hooks/useSweets', () => ({
  usePurchaseSweet: vi.fn(),
}));

describe('SweetCard', () => {
  const mockMutate = vi.fn();
  const mockSweet = createMockSweet();

  beforeEach(() => {
    vi.clearAllMocks();
    useAuthStore.getState().logout();

    vi.mocked(sweetHooks.usePurchaseSweet).mockReturnValue({
      mutate: mockMutate,
      isPending: false,
    } as any);
  });

  it('should render sweet information', () => {
    render(<SweetCard sweet={mockSweet} />);

    expect(screen.getByText(mockSweet.name)).toBeInTheDocument();
    expect(screen.getByText(mockSweet.description)).toBeInTheDocument();
    expect(screen.getByText(`₹${mockSweet.price.toFixed(0)}`)).toBeInTheDocument();
  });

  it('should render category badge', () => {
    render(<SweetCard sweet={mockSweet} />);

    expect(screen.getByText('Chocolate')).toBeInTheDocument();
  });

  it('should show stock count', () => {
    render(<SweetCard sweet={mockSweet} />);

    expect(screen.getByText(`${mockSweet.quantity} in stock`)).toBeInTheDocument();
  });

  it('should show out of stock badge when quantity is 0', () => {
    const outOfStockSweet = createMockSweet({ quantity: 0 });
    render(<SweetCard sweet={outOfStockSweet} />);

    expect(screen.getByText('Out of Stock')).toBeInTheDocument();
  });

  it('should show login prompt when not authenticated', () => {
    render(<SweetCard sweet={mockSweet} />);

    expect(screen.getByText('Login to Purchase')).toBeInTheDocument();
  });

  it('should show buy button when authenticated', () => {
    useAuthStore.setState({
      user: { id: '1', name: 'Test', email: 'test@test.com', role: 'USER', createdAt: '' },
      accessToken: 'token',
    });

    render(<SweetCard sweet={mockSweet} />);

    expect(screen.getByText('Buy Now')).toBeInTheDocument();
  });

  it('should disable buy button when out of stock', () => {
    useAuthStore.setState({
      user: { id: '1', name: 'Test', email: 'test@test.com', role: 'USER', createdAt: '' },
      accessToken: 'token',
    });

    const outOfStockSweet = createMockSweet({ quantity: 0 });
    render(<SweetCard sweet={outOfStockSweet} />);

    const buyButton = screen.getByText('Out of Stock');
    expect(buyButton.closest('button')).toBeDisabled();
  });

  it('should call purchase mutation when buy button is clicked', async () => {
    useAuthStore.setState({
      user: { id: '1', name: 'Test', email: 'test@test.com', role: 'USER', createdAt: '' },
      accessToken: 'token',
    });

    const { user } = render(<SweetCard sweet={mockSweet} />);

    await user.click(screen.getByText('Buy Now'));

    expect(mockMutate).toHaveBeenCalledWith({ id: mockSweet.id, quantity: 1 });
  });

  it('should update quantity when plus/minus buttons are clicked', async () => {
    useAuthStore.setState({
      user: { id: '1', name: 'Test', email: 'test@test.com', role: 'USER', createdAt: '' },
      accessToken: 'token',
    });

    const { user } = render(<SweetCard sweet={mockSweet} />);

    // Find quantity controls by testing aria labels
    const plusButton = screen.getByRole('button', { name: /increase/i });
    const minusButton = screen.getByRole('button', { name: /decrease/i });

    await user.click(plusButton);
    expect(screen.getByText('2')).toBeInTheDocument();

    await user.click(minusButton);
    expect(screen.getByText('1')).toBeInTheDocument();
  });
});
