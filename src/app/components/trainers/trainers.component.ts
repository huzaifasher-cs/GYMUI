import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
    selector: 'app-trainers',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './trainers.component.html',
    styles: []
})
export class TrainersComponent {
    trainers = [
        {
            id: 1,
            name: 'Alex Thompson',
            specialty: 'Strength & Conditioning',
            bio: 'Certified strength coach with 10 years of experience helping athletes reach their peak performance.',
            image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=800&auto=format&fit=crop',
            socials: ['twitter', 'instagram', 'linkedin']
        },
        {
            id: 2,
            name: 'Sarah Martinez',
            specialty: 'Yoga & Mindfulness',
            bio: 'Promoting holistic health through yoga and meditation practices for over 8 years.',
            image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&auto=format&fit=crop',
            socials: ['facebook', 'instagram']
        },
        {
            id: 3,
            name: 'James Wilson',
            specialty: 'Nutrition Expert',
            bio: 'Registered dietitian specializing in sports nutrition and healthy lifestyle management.',
            image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&auto=format&fit=crop',
            socials: ['linkedin', 'twitter']
        },
        {
            id: 4,
            name: 'Emily Chen',
            specialty: 'HIIT & Cardio',
            bio: 'Former track athlete turned high-intensity interval training specialist.',
            image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=800&auto=format&fit=crop',
            socials: ['instagram']
        }
    ];
}
