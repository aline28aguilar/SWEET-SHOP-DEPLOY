import { describe, it, expect, vi, beforeEach } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { render } from '../../test/testUtils';
import { Register } from '../../pages/Register';
import { useAuthStore } from '../../store/authStore';
import * as authHooks from '../../hooks/useAuth';

// Mock useAuth hooks
vi.mock('../../hooks/useAuth', () => ({
  useLogin: vi.fn(),
  useRegister: vi.fn(),
  useLogout: vi.fn(),
}));

describe('Register Page', () => {
  const mockMutate = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    useAuthStore.getState().logout();

    vi.mocked(authHooks.useRegister).mockReturnValue({
      mutate: mockMutate,
      isPending: false,
      isError: false,
      error: null,
    } as any);
  });

  it('should render registration form', () => {
    render(<Register />);

    expect(screen.getByText('Create Account')).toBeInTheDocument();
    expect(screen.getByTestId('name-input')).toBeInTheDocument();
    expect(screen.getByTestId('email-input')).toBeInTheDocument();
    expect(screen.getByTestId('password-input')).toBeInTheDocument();
    expect(screen.getByTestId('confirm-password-input')).toBeInTheDocument();
    expect(screen.getByTestId('register-button')).toBeInTheDocument();
  });

  it('should show validation errors for empty fields', async () => {
    const { user } = render(<Register />);

    await user.click(screen.getByTestId('register-button'));

    expect(screen.getByText('Name is required')).toBeInTheDocument();
    expect(screen.getByText('Email is required')).toBeInTheDocument();
    expect(screen.getByText('Password is required')).toBeInTheDocument();
    expect(mockMutate).not.toHaveBeenCalled();
  });

  it('should show validation error for short name', async () => {
    const { user } = render(<Register />);

    await user.type(screen.getByTestId('name-input'), 'A');
    await user.type(screen.getByTestId('email-input'), 'test@example.com');
    await user.type(screen.getByTestId('password-input'), 'Password123');
    await user.type(screen.getByTestId('confirm-password-input'), 'Password123');
    await user.click(screen.getByTestId('register-button'));

    expect(screen.getByText('Name must be at least 2 characters')).toBeInTheDocument();
    expect(mockMutate).not.toHaveBeenCalled();
  });

  it('should show validation error for short password', async () => {
    const { user } = render(<Register />);

    await user.type(screen.getByTestId('name-input'), 'John Doe');
    await user.type(screen.getByTestId('email-input'), 'test@example.com');
    await user.type(screen.getByTestId('password-input'), 'Pass1');
    await user.type(screen.getByTestId('confirm-password-input'), 'Pass1');
    await user.click(screen.getByTestId('register-button'));

    expect(screen.getByText('Password must be at least 8 characters')).toBeInTheDocument();
    expect(mockMutate).not.toHaveBeenCalled();
  });

  it('should show validation error for password without required characters', async () => {
    const { user } = render(<Register />);

    await user.type(screen.getByTestId('name-input'), 'John Doe');
    await user.type(screen.getByTestId('email-input'), 'test@example.com');
    await user.type(screen.getByTestId('password-input'), 'password');
    await user.type(screen.getByTestId('confirm-password-input'), 'password');
    await user.click(screen.getByTestId('register-button'));

    expect(
      screen.getByText('Password must contain uppercase, lowercase, and number')
    ).toBeInTheDocument();
    expect(mockMutate).not.toHaveBeenCalled();
  });

  it('should show validation error for mismatched passwords', async () => {
    const { user } = render(<Register />);

    await user.type(screen.getByTestId('name-input'), 'John Doe');
    await user.type(screen.getByTestId('email-input'), 'test@example.com');
    await user.type(screen.getByTestId('password-input'), 'Password123');
    await user.type(screen.getByTestId('confirm-password-input'), 'Password456');
    await user.click(screen.getByTestId('register-button'));

    expect(screen.getByText('Passwords do not match')).toBeInTheDocument();
    expect(mockMutate).not.toHaveBeenCalled();
  });

  it('should call register mutation with valid data', async () => {
    const { user } = render(<Register />);

    await user.type(screen.getByTestId('name-input'), 'John Doe');
    await user.type(screen.getByTestId('email-input'), 'test@example.com');
    await user.type(screen.getByTestId('password-input'), 'Password123');
    await user.type(screen.getByTestId('confirm-password-input'), 'Password123');
    await user.click(screen.getByTestId('register-button'));

    await waitFor(() => {
      expect(mockMutate).toHaveBeenCalledWith({
        name: 'John Doe',
        email: 'test@example.com',
        password: 'Password123',
      });
    });
  });

  it('should show loading state when submitting', () => {
    vi.mocked(authHooks.useRegister).mockReturnValue({
      mutate: mockMutate,
      isPending: true,
      isError: false,
      error: null,
    } as any);

    render(<Register />);

    expect(screen.getByTestId('register-button')).toBeDisabled();
  });

  it('should have link to login page', () => {
    render(<Register />);

    const loginLink = screen.getByRole('link', { name: /sign in/i });
    expect(loginLink).toHaveAttribute('href', '/login');
  });
});
