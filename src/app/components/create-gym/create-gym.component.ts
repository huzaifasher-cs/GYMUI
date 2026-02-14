import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { GymService } from '../../services/gym.service';
import { ToastService } from '../../shared/services/toast.service';

@Component({
    selector: 'app-create-gym',
    standalone: true,
    imports: [CommonModule, FormsModule, RouterModule],
    templateUrl: './create-gym.component.html'
})
export class CreateGymComponent {
    private gymService = inject(GymService);
    private toastService = inject(ToastService);
    private router = inject(Router);

    gymForm = {
        name: '',
        address: '',
        contactPhone: '',
        contactEmail: '',
        description: '',
        city: '',
        country: '',
        latitude: 0,
        longitude: 0,
        subscriptionPlan: 'Basic',
        isActive: true
    };

    isSubmitting = false;

    onSubmit() {
        this.isSubmitting = true;
        this.gymService.addTenant(this.gymForm).subscribe({
            next: () => {
                this.toastService.success('Gym created successfully!');
                this.isSubmitting = false;
                this.router.navigate(['/dashboard']);
            },
            error: (err) => {
                console.error(err);
                this.toastService.error('Failed to create gym. Please check the details.');
                this.isSubmitting = false;
            }
        });
    }

    onFileSelected(event: any) {
        // Handle image upload logic here
        this.toastService.info('Image upload functionality is coming soon!');
    }
}
