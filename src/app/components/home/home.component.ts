import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
    selector: 'app-home',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.css']
})
export class HomeComponent {
    features = [
        {
            icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z',
            title: 'Expert Trainers',
            description: 'Work with certified professionals who are passionate about your fitness journey.'
        },
        {
            icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
            title: 'Flexible Hours',
            description: 'Access our facilities 24/7 to fit your busy schedule and lifestyle.'
        },
        {
            icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
            title: 'Premium Equipment',
            description: 'State-of-the-art machines and equipment for the best workout experience.'
        },
        {
            icon: 'M13 10V3L4 14h7v7l9-11h-7z',
            title: 'Group Classes',
            description: 'Join energizing group sessions including Yoga, Zumba, Cardio, and more.'
        }
    ];

    stats = [
        { number: '5000+', label: 'Active Members' },
        { number: '50+', label: 'Expert Trainers' },
        { number: '100+', label: 'Group Classes' },
        { number: '24/7', label: 'Gym Access' }
    ];

    testimonials = [
        {
            name: 'Sarah Johnson',
            role: 'Fitness Enthusiast',
            image: 'https://ui-avatars.com/api/?name=Sarah+Johnson&background=0ea5e9&color=fff&size=100',
            text: 'FitZone transformed my life! The trainers are incredibly supportive and the facilities are world-class.'
        },
        {
            name: 'Mike Chen',
            role: 'Marathon Runner',
            image: 'https://ui-avatars.com/api/?name=Mike+Chen&background=d946ef&color=fff&size=100',
            text: 'Best gym I\'ve ever joined. The personalized training programs helped me achieve my goals faster.'
        },
        {
            name: 'Emily Davis',
            role: 'Yoga Instructor',
            image: 'https://ui-avatars.com/api/?name=Emily+Davis&background=10b981&color=fff&size=100',
            text: 'Amazing community and top-notch equipment. I recommend FitZone to everyone serious about fitness.'
        }
    ];

    classes = [
        {
            name: 'Yoga & Meditation',
            description: 'Find your inner peace with our expert-led yoga sessions',
            difficulty: 'Beginner',
            duration: '60 min',
            image: 'assets/images/yoga.png'
        },
        {
            name: 'HIIT Training',
            description: 'High-intensity workouts for maximum calorie burn',
            difficulty: 'Advanced',
            duration: '45 min',
            image: 'assets/images/hiit.png'
        },
        {
            name: 'Strength & Conditioning',
            description: 'Build muscle and increase strength with our programs',
            difficulty: 'Intermediate',
            duration: '90 min',
            image: 'assets/images/gym-interior.png'
        }
    ];
}
