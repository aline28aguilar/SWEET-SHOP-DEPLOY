import { describe, it, expect, beforeEach } from 'vitest';
import { useAuthStore } from '../../store/authStore';

describe('Auth Store', () => {
  beforeEach(() => {
    useAuthStore.getState().logout();
  });

  it('should have initial state', () => {
    const state = useAuthStore.getState();

    expect(state.user).toBeNull();
    expect(state.accessToken).toBeNull();
    expect(state.refreshToken).toBeNull();
    expect(state.isAuthenticated).toBe(false);
    expect(state.isAdmin).toBe(false);
  });

  it('should set tokens', () => {
    useAuthStore.getState().setTokens('access-token', 'refresh-token');

    const state = useAuthStore.getState();
    expect(state.accessToken).toBe('access-token');
    expect(state.refreshToken).toBe('refresh-token');
  });

  it('should set user', () => {
    const user = {
      id: '1',
      name: 'Test User',
      email: 'test@example.com',
      role: 'USER' as const,
      createdAt: new Date().toISOString(),
    };

    useAuthStore.getState().setUser(user);

    const state = useAuthStore.getState();
    expect(state.user).toEqual(user);
  });

  it('should return isAuthenticated as true when user and tokens are set', () => {
    const user = {
      id: '1',
      name: 'Test User',
      email: 'test@example.com',
      role: 'USER' as const,
      createdAt: new Date().toISOString(),
    };

    useAuthStore.getState().setUser(user);
    useAuthStore.getState().setTokens('access-token', 'refresh-token');

    const state = useAuthStore.getState();
    expect(state.isAuthenticated).toBe(true);
  });

  it('should return isAdmin as true when user role is ADMIN', () => {
    const adminUser = {
      id: '1',
      name: 'Admin User',
      email: 'admin@example.com',
      role: 'ADMIN' as const,
      createdAt: new Date().toISOString(),
    };

    useAuthStore.getState().setUser(adminUser);
    useAuthStore.getState().setTokens('access-token', 'refresh-token');

    const state = useAuthStore.getState();
    expect(state.isAdmin).toBe(true);
  });

  it('should return isAdmin as false when user role is USER', () => {
    const user = {
      id: '1',
      name: 'Test User',
      email: 'test@example.com',
      role: 'USER' as const,
      createdAt: new Date().toISOString(),
    };

    useAuthStore.getState().setUser(user);
    useAuthStore.getState().setTokens('access-token', 'refresh-token');

    const state = useAuthStore.getState();
    expect(state.isAdmin).toBe(false);
  });

  it('should logout and clear state', () => {
    const user = {
      id: '1',
      name: 'Test User',
      email: 'test@example.com',
      role: 'USER' as const,
      createdAt: new Date().toISOString(),
    };

    useAuthStore.getState().setUser(user);
    useAuthStore.getState().setTokens('access-token', 'refresh-token');

    useAuthStore.getState().logout();

    const state = useAuthStore.getState();
    expect(state.user).toBeNull();
    expect(state.accessToken).toBeNull();
    expect(state.refreshToken).toBeNull();
    expect(state.isAuthenticated).toBe(false);
    expect(state.isAdmin).toBe(false);
  });
});
