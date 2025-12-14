import { Role } from '@prisma/client';
import { userRepository, UserWithoutPassword } from '../repositories';
import {
  hashPassword,
  comparePassword,
  generateTokens,
  verifyRefreshToken,
  getRefreshTokenExpiry,
} from '../utils/auth';
import { 
  UnauthorizedError, 
  ConflictError, 
  BadRequestError 
} from '../utils/errors';
import { TokenPair, AuthenticatedUser } from '../types';

export interface RegisterData {
  email: string;
  password: string;
  name: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface AuthResult {
  user: AuthenticatedUser;
  accessToken: string;
  refreshToken: string;
}

export class AuthService {
  async register(data: RegisterData): Promise<AuthResult> {
    // Check if user exists
    const existingUser = await userRepository.findByEmail(data.email);
    if (existingUser) {
      throw new ConflictError('User with this email already exists');
    }

    // Hash password
    const hashedPassword = await hashPassword(data.password);

    // Create user
    const user = await userRepository.create({
      email: data.email,
      password: hashedPassword,
      name: data.name,
    });

    // Generate tokens
    const tokens = generateTokens({
      userId: user.id,
      role: user.role,
    });

    // Save refresh token
    await userRepository.saveRefreshToken(
      user.id,
      tokens.refreshToken,
      getRefreshTokenExpiry()
    );

    return {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
      ...tokens,
    };
  }

  async login(data: LoginData): Promise<AuthResult> {
    // Find user
    const user = await userRepository.findByEmail(data.email);
    if (!user) {
      throw new UnauthorizedError('Invalid email or password');
    }

    // Verify password
    const isValidPassword = await comparePassword(data.password, user.password);
    if (!isValidPassword) {
      throw new UnauthorizedError('Invalid email or password');
    }

    // Generate tokens
    const tokens = generateTokens({
      userId: user.id,
      role: user.role,
    });

    // Save refresh token
    await userRepository.saveRefreshToken(
      user.id,
      tokens.refreshToken,
      getRefreshTokenExpiry()
    );

    return {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
      ...tokens,
    };
  }

  async refreshTokens(refreshToken: string): Promise<TokenPair> {
    try {
      // Verify refresh token
      const payload = verifyRefreshToken(refreshToken);

      // Check if token exists in database
      const storedToken = await userRepository.findRefreshToken(refreshToken);
      if (!storedToken) {
        throw new UnauthorizedError('Invalid refresh token');
      }

      // Check if token is expired
      if (storedToken.expiresAt < new Date()) {
        await userRepository.deleteRefreshToken(refreshToken);
        throw new UnauthorizedError('Refresh token has expired');
      }

      // Get user
      const user = await userRepository.findById(payload.userId);
      if (!user) {
        throw new UnauthorizedError('User not found');
      }

      // Delete old refresh token (rotation)
      await userRepository.deleteRefreshToken(refreshToken);

      // Generate new tokens
      const tokens = generateTokens({
        userId: user.id,
        role: user.role,
      });

      // Save new refresh token
      await userRepository.saveRefreshToken(
        user.id,
        tokens.refreshToken,
        getRefreshTokenExpiry()
      );

      return tokens;
    } catch (error) {
      if (error instanceof UnauthorizedError) {
        throw error;
      }
      throw new UnauthorizedError('Invalid refresh token');
    }
  }

  async logout(refreshToken: string): Promise<void> {
    await userRepository.deleteRefreshToken(refreshToken);
  }

  async getUserById(userId: string): Promise<AuthenticatedUser | null> {
    const user = await userRepository.findById(userId);
    if (!user) return null;

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    };
  }
}

export const authService = new AuthService();
