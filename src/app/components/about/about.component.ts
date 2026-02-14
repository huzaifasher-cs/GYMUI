import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
    selector: 'app-about',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './about.component.html',
    styleUrls: ['./about.component.css']
})
export class AboutComponent {
    values = [
        { icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z', title: 'Excellence', description: 'We strive for excellence in everything we do' },
        { icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z', title: 'Community', description: 'Building a supportive fitness family' },
        { icon: 'M13 10V3L4 14h7v7l9-11h-7z', title: 'Innovation', description: 'Using cutting-edge technology and methods' },
        { icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z', title: 'Passion', description: 'Passionate about health and fitness' }
    ];

    teamMembers = [
        { name: 'Alex Thompson', role: 'Head Trainer', specialty: 'Strength & Conditioning', image: 'https://ui-avatars.com/api/?name=Alex+Thompson&background=0ea5e9&color=fff&size=200' },
        { name: 'Sarah Martinez', role: 'Yoga Instructor', specialty: 'Yoga & Mindfulness', image: 'https://ui-avatars.com/api/?name=Sarah+Martinez&background=d946ef&color=fff&size=200' },
        { name: 'James Wilson', role: 'Nutrition Expert', specialty: 'Diet & Nutrition', image: 'https://ui-avatars.com/api/?name=James+Wilson&background=10b981&color=fff&size=200' },
        { name: 'Emily Chen', role: 'Cardio Specialist', specialty: 'HIIT & Cardio', image: 'https://ui-avatars.com/api/?name=Emily+Chen&background=f59e0b&color=fff&size=200' }
    ];
}
