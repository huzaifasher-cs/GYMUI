export interface User {
    id?: string;
    tenantId?: number;
    firstName: string;
    lastName: string;
    email: string;
    userName?: string;
    phone?: string;
    role: string;
    isActive?: boolean;
    profileImageUrl?: string;
    lastLoginDate?: string;
    address?: string;
    dateOfBirth?: string;
    gender?: string;
    specialization?: string;
    hourlyRate?: number;
}

export interface LoginRequest {
    email: string;
    password: string;
}

export interface RegisterRequest {
    tenantId?: number;
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
    password: string;
    confirmPassword: string;
    role?: string;
    dateOfBirth?: string;
    gender?: string;
    address?: string;
    profileImageUrl?: string;
}

export interface AuthResponse {
    token: string;
    user: User;
    expiresAt: string;
}

export interface Tenant {
    id?: number;
    name: string;
    email: string;
    phone?: string;
    address?: string;
    city?: string;
    state?: string;
    zipCode?: string;
    subscriptionStatus?: string;
    subscriptionEndDate?: string;
    maxMembers?: number;
    logoUrl?: string;
    settings?: string;
}
