import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { GymService } from '../../services/gym.service';
import { AuthService } from '../../services/auth.service';
import { GymClass, ClassSchedule } from '../../models/member.model';
import { forkJoin, map } from 'rxjs';

interface ClassDisplay extends GymClass {
    image: string;
    calories: string;
    scheduleList: string[];
}

@Component({
    selector: 'app-classes',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './classes.component.html',
    styles: []
})
export class ClassesComponent implements OnInit {
    activeFilter = 'All';
    classes: ClassDisplay[] = [];
    filteredClasses: ClassDisplay[] = [];
    filters = ['All', 'Beginner', 'Intermediate', 'Advanced'];
    isLoading = true;

    private images = [
        'assets/images/yoga.png',
        'assets/images/hiit.png',
        'assets/images/gym-interior.png',
        'assets/images/trainer.png'
    ];

    constructor(
        private gymService: GymService,
        private authService: AuthService,
        private router: Router
    ) { }

    ngOnInit() {
        this.loadClasses();
    }

    loadClasses() {
        this.isLoading = true;
        const tenantId = this.authService.currentUserValue?.tenantId || 1;

        forkJoin({
            classes: this.gymService.getGymClasses(tenantId),
            schedules: this.gymService.getClassSchedules(tenantId)
        }).subscribe({
            next: (data) => {
                if (!data.classes || data.classes.length === 0) {
                    this.useMockData();
                    return;
                }

                this.classes = data.classes.map((c, index) => {
                    const classSchedules = data.schedules.filter(s => s.gymClassId === c.id);
                    const scheduleStrings = classSchedules.map(s => {
                        const date = new Date(s.scheduledDate);
                        const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
                        const day = days[date.getDay()] || 'TBD';
                        const time = s.startTime.substring(0, 5); // Format TimeSpan HH:mm
                        return `${day} ${time}`;
                    });

                    return {
                        ...c,
                        image: this.images[index % this.images.length],
                        calories: '300-500',
                        scheduleList: scheduleStrings.length > 0 ? scheduleStrings : ['Check Schedule']
                    } as ClassDisplay;
                });
                this.filteredClasses = this.classes;
                this.isLoading = false;
            },
            error: (err) => {
                console.error('Error loading classes', err);
                this.useMockData();
            }
        });
    }

    useMockData() {
        this.isLoading = false;
        this.classes = [
            {
                id: 1,
                name: 'Power Yoga',
                description: 'A vigorous fitness-based approach to vinyasa-style yoga.',
                category: 'Yoga',
                image: 'assets/images/yoga.png',
                difficultyLevel: 'Intermediate',
                durationInMinutes: 60,
                maxCapacity: 20,
                calories: '300-400',
                scheduleList: ['Mon 09:00', 'Wed 18:00', 'Fri 07:00'],
                isActive: true
            },
            {
                id: 2,
                name: 'HIIT Blast',
                description: 'High Intensity Interval Training to burn fat and build muscle.',
                category: 'Cardio',
                image: 'assets/images/hiit.png',
                difficultyLevel: 'Advanced',
                durationInMinutes: 45,
                maxCapacity: 20,
                calories: '600-800',
                scheduleList: ['Tue 17:30', 'Thu 17:30', 'Sat 10:00'],
                isActive: true
            },
            {
                id: 3,
                name: 'Zumba Dance',
                description: 'A fusion of Latin and International music - dance themes that create a dynamic workout.',
                category: 'Dance',
                image: 'assets/images/gym-interior.png',
                difficultyLevel: 'Beginner',
                durationInMinutes: 60,
                maxCapacity: 20,
                calories: '400-500',
                scheduleList: ['Mon 19:00', 'Wed 19:00', 'Fri 18:00'],
                isActive: true
            }
        ] as ClassDisplay[];
        this.filteredClasses = this.classes;
    }

    filterClasses(filter: string) {
        this.activeFilter = filter;
        if (filter === 'All') {
            this.filteredClasses = this.classes;
        } else {
            this.filteredClasses = this.classes.filter(c => c.difficultyLevel === filter);
        }
    }

    bookClass(gymClass: ClassDisplay) {
        if (!this.authService.isAuthenticated) {
            this.router.navigate(['/login'], { queryParams: { returnUrl: '/classes' } });
            return;
        }

        if (confirm(`Do you want to book a spot for ${gymClass.name}?`)) {
            // Find a schedule for this specific class
            this.gymService.getClassSchedulesByClass(gymClass.id!).subscribe({
                next: (schedules) => {
                    const classSchedules = schedules; // Already filtered by classId in this new endpoint
                    if (classSchedules.length > 0) {
                        // In a real scenario, we would let the user pick a schedule if there are multiple.
                        // For now, we select the first available schedule to enable functionality.
                        const scheduleId = classSchedules[0].id; // Pick first one

                        if (scheduleId) {
                            // 1. Get Member Profile (ID)
                            this.gymService.getMemberProfile().subscribe({
                                next: (member) => {
                                    if (member && member.id) {
                                        // 2. Book the Class
                                        this.gymService.bookClass(scheduleId, member.id!, gymClass.id!).subscribe({
                                            next: () => {
                                                alert(`Successfully booked ${gymClass.name}! check your dashboard.`);
                                            },
                                            error: (err) => {
                                                console.error('Booking failed', err);
                                                alert(`Booking failed: ${err.error?.message || 'Unknown error'}`);
                                            }
                                        });
                                    } else {
                                        alert('Could not find your member profile. Please contact staff.');
                                    }
                                },
                                error: (err) => {
                                    console.error('Error fetching member profile', err);
                                    alert('Error retrieving user information. Please try logging in again.');
                                }
                            });
                        }
                    } else {
                        alert(`No schedules available for ${gymClass.name} right now.`);
                    }
                },
                error: (err) => {
                    console.error('Error fetching schedules', err);
                    alert('Could not load class schedules.');
                }
            });
        }
    }
}
