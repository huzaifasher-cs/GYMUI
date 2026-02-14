import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AfterViewInit, inject } from '@angular/core';
import { ToastService } from '../../shared/services/toast.service';

declare var L: any;

@Component({
    selector: 'app-contact',
    standalone: true,
    imports: [CommonModule, FormsModule, RouterModule],
    templateUrl: './contact.component.html',
    styleUrls: ['./contact.component.css']
})
export class ContactComponent implements AfterViewInit {
    private toastService = inject(ToastService);
    contactForm = {
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    };

    isSubmitting = false;
    successMessage = '';
    errorMessage = '';

    contactInfo = [
        { icon: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z', title: 'Phone', value: '+1 (555) 123-4567' },
        { icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', title: 'Email', value: 'info@fitzone.com' },
        { icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z', title: 'Address', value: '123 Fitness Street, Gym City, GC 12345' },
        { icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', title: 'Hours', value: 'Mon-Fri: 5AM-11PM, Sat-Sun: 7AM-9PM' }
    ];

    ngAfterViewInit() {
        this.initMap();
    }

    private initMap() {
        const lat = 40.7128;
        const lng = -74.0060;

        const map = L.map('map').setView([lat, lng], 13);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(map);

        L.marker([lat, lng]).addTo(map)
            .bindPopup('FitZone Main Gym')
            .openPopup();
    }

    onSubmit() {
        this.isSubmitting = true;

        // Simulate API call
        setTimeout(() => {
            this.isSubmitting = false;
            this.toastService.success('Thank you for contacting us! We\'ll get back to you soon.');
            this.contactForm = { name: '', email: '', phone: '', subject: '', message: '' };
        }, 1500);
    }
}
