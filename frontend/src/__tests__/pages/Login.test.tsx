import { describe, it, expect, vi, beforeEach } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { render, createMockUser } from '../../test/testUtils';
import { Login } from '../../pages/Login';
import { useAuthStore } from '../../store/authStore';
import * as authHooks from '../../hooks/useAuth';

// Mock useAuth hooks
vi.mock('../../hooks/useAuth', () => ({
  useLogin: vi.fn(),
  useRegister: vi.fn(),
  useLogout: vi.fn(),
}));

describe('Login Page', () => {
  const mockMutate = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    useAuthStore.getState().logout();

    vi.mocked(authHooks.useLogin).mockReturnValue({
      mutate: mockMutate,
      isPending: false,
      isError: false,
      error: null,
    } as any);
  });

  it('should render login form', () => {
    render(<Login />);

    expect(screen.getByText('Welcome Back!')).toBeInTheDocument();
    expect(screen.getByTestId('email-input')).toBeInTheDocument();
    expect(screen.getByTestId('password-input')).toBeInTheDocument();
    expect(screen.getByTestId('login-button')).toBeInTheDocument();
  });

  it('should show validation errors for empty fields', async () => {
    const { user } = render(<Login />);

    await user.click(screen.getByTestId('login-button'));

    expect(screen.getByText('Email is required')).toBeInTheDocument();
    expect(screen.getByText('Password is required')).toBeInTheDocument();
    expect(mockMutate).not.toHaveBeenCalled();
  });

  it('should show validation error for invalid email', async () => {
    const { user } = render(<Login />);

    await user.type(screen.getByTestId('email-input'), 'invalid-email');
    await user.type(screen.getByTestId('password-input'), 'password123');
    await user.click(screen.getByTestId('login-button'));

    expect(screen.getByText('Invalid email format')).toBeInTheDocument();
    expect(mockMutate).not.toHaveBeenCalled();
  });

  it('should call login mutation with valid credentials', async () => {
    const { user } = render(<Login />);

    await user.type(screen.getByTestId('email-input'), 'test@example.com');
    await user.type(screen.getByTestId('password-input'), 'password123');
    await user.click(screen.getByTestId('login-button'));

    await waitFor(() => {
      expect(mockMutate).toHaveBeenCalledWith({
        email: 'test@example.com',
        password: 'password123',
      });
    });
  });

  it('should toggle password visibility', async () => {
    const { user } = render(<Login />);

    const passwordInput = screen.getByTestId('password-input');
    expect(passwordInput).toHaveAttribute('type', 'password');

    // Find and click the toggle button (contains eye icon)
    const toggleButtons = screen.getAllByRole('button');
    const toggleButton = toggleButtons.find(
      (btn) => !btn.textContent?.includes('Sign')
    );

    if (toggleButton) {
      await user.click(toggleButton);
      expect(passwordInput).toHaveAttribute('type', 'text');

      await user.click(toggleButton);
      expect(passwordInput).toHaveAttribute('type', 'password');
    }
  });

  it('should show loading state when submitting', () => {
    vi.mocked(authHooks.useLogin).mockReturnValue({
      mutate: mockMutate,
      isPending: true,
      isError: false,
      error: null,
    } as any);

    render(<Login />);

    expect(screen.getByTestId('login-button')).toBeDisabled();
  });

  it('should have link to register page', () => {
    render(<Login />);

    const registerLink = screen.getByRole('link', { name: /sign up/i });
    expect(registerLink).toHaveAttribute('href', '/register');
  });
});
