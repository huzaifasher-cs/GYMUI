import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { AuthResponse, LoginRequest, RegisterRequest, User } from '../models/user.model';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private apiUrl = 'https://localhost:7233/api'; // Update with your backend URL
    private currentUserSubject: BehaviorSubject<User | null>;
    public currentUser: Observable<User | null>;

    constructor(private http: HttpClient) {
        const storedUser = localStorage.getItem('currentUser');
        this.currentUserSubject = new BehaviorSubject<User | null>(
            storedUser ? JSON.parse(storedUser) : null
        );
        this.currentUser = this.currentUserSubject.asObservable();
    }

    public get currentUserValue(): User | null {
        return this.currentUserSubject.value;
    }

    public get isAuthenticated(): boolean {
        return !!this.currentUserValue;
    }

    login(credentials: LoginRequest): Observable<AuthResponse> {
        return this.http.post<AuthResponse>(`${this.apiUrl}/Auth/login`, credentials)
            .pipe(
                tap(response => {
                    if (response && response.token) {
                        localStorage.setItem('currentUser', JSON.stringify(response.user));
                        localStorage.setItem('token', response.token);
                        this.currentUserSubject.next(response.user);
                    }
                })
            );
    }

    register(data: RegisterRequest): Observable<AuthResponse> {
        return this.http.post<AuthResponse>(`${this.apiUrl}/Auth/register`, data)
            .pipe(
                tap(response => {
                    if (response && response.token) {
                        localStorage.setItem('currentUser', JSON.stringify(response.user));
                        localStorage.setItem('token', response.token);
                        this.currentUserSubject.next(response.user);
                    }
                })
            );
    }

    logout(): void {
        localStorage.removeItem('currentUser');
        localStorage.removeItem('token');
        this.currentUserSubject.next(null);
    }

    getToken(): string | null {
        return localStorage.getItem('token');
    }

    hasRole(roles: string[]): boolean {
        const user = this.currentUserValue;
        if (!user || !user.role) return false;
        return roles.map(r => r.toLowerCase()).includes(user.role.toLowerCase());
    }

    get isAdmin(): boolean {
        return this.hasRole(['Admin', 'SuperAdmin']);
    }

    get isManager(): boolean {
        return this.hasRole(['Manager', 'Admin', 'SuperAdmin']);
    }

    get isTrainer(): boolean {
        return this.hasRole(['Trainer']);
    }

    get isStaff(): boolean {
        return this.hasRole(['Staff', 'Manager', 'Admin', 'SuperAdmin']);
    }

    get isSuperAdmin(): boolean {
        return this.hasRole(['SuperAdmin']);
    }

    get isMember(): boolean {
        return this.hasRole(['Member']);
    }
}
