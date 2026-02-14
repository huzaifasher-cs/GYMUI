import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { RegisterRequest } from '../../models/user.model';
import { ToastService } from '../../shared/services/toast.service';

@Component({
    selector: 'app-register',
    standalone: true,
    imports: [CommonModule, FormsModule, RouterModule],
    templateUrl: './register.component.html',
    styleUrls: ['./register.component.css']
})
export class RegisterComponent {
    private authService = inject(AuthService);
    private router = inject(Router);
    private toastService = inject(ToastService);

    registerData: RegisterRequest = {
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
        gender: '',
        dateOfBirth: '',
        address: '',
        role: 'Member',
        tenantId: 1
    };

    imagePreview: string | null = null;
    selectedFile: File | null = null;
    isLoading = false;
    errorMessage = '';

    onSubmit() {
        // Validation
        if (this.registerData.password !== this.registerData.confirmPassword) {
            this.toastService.error('Passwords do not match');
            return;
        }

        if (this.registerData.password.length < 6) {
            this.toastService.error('Password must be at least 6 characters');
            return;
        }

        this.isLoading = true;
        this.errorMessage = '';

        this.authService.register(this.registerData).subscribe({
            next: (response) => {
                this.isLoading = false;
                this.toastService.success('Registration successful! Welcome to FitZone.');
                this.router.navigate(['/dashboard']);
            },
            error: (error) => {
                this.isLoading = false;
                this.errorMessage = error.error?.message || 'Registration failed. Please try again.';
                this.toastService.error(this.errorMessage);
            }
        });
    }

    onFileSelected(event: any) {
        const file = event.target.files[0];
        if (file) {
            this.selectedFile = file;
            const reader = new FileReader();
            reader.onload = () => {
                this.imagePreview = reader.result as string;
                this.registerData.profileImageUrl = this.imagePreview; // Store base64
            };
            reader.readAsDataURL(file);
        }
    }
}
