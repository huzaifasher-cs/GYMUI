import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { GymService } from '../../services/gym.service';
import { AuthService } from '../../services/auth.service';
import { MembershipPlan } from '../../models/member.model';

interface PlanDisplay {
    id?: number;
    name: string;
    price: string;
    duration: string;
    features: string[];
    recommended: boolean;
    description?: string;
}

@Component({
    selector: 'app-plans',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './plans.component.html',
    styles: []
})
export class PlansComponent implements OnInit {
    plans: PlanDisplay[] = [];
    isLoading = true;

    constructor(
        private gymService: GymService,
        private authService: AuthService
    ) { }

    ngOnInit() {
        this.loadPlans();
    }

    loadPlans() {
        this.isLoading = true;
        const tenantId = this.authService.currentUserValue?.tenantId || 1;
        this.gymService.getMembershipPlans(tenantId).subscribe({
            next: (data) => {
                if (data.length === 0) {
                    this.useMockData();
                    return;
                }

                this.plans = data.map(p => {
                    const features = [];
                    if (p.hasLockerAccess) features.push('Locker room access');
                    if (p.hasSaunaAccess) features.push('Sauna & Steam room');
                    if (p.hasSwimmingPoolAccess) features.push('Swimming pool access');
                    if (p.hasDietPlan) features.push('Diet plan included');
                    if (p.hasPersonalTrainer) features.push('Personal Trainer access');
                    if (p.maxClassesPerWeek) features.push(`${p.maxClassesPerWeek} classes/week`);

                    // Add some default features if list is short
                    if (features.length < 2) {
                        features.push('Gym floor access', 'Free WiFi');
                    }

                    return {
                        id: p.id,
                        name: p.name,
                        price: `$${p.price}`,
                        duration: p.durationType === 'Monthly' ? '/mo' : p.durationType === 'Yearly' ? '/yr' : '',
                        features: features,
                        recommended: p.price > 50 && p.price < 100, // Heuristic for recommended
                        description: p.description
                    };
                });
                this.isLoading = false;
            },
            error: (err) => {
                console.error('Error loading plans', err);
                this.useMockData();
            }
        });
    }

    useMockData() {
        this.isLoading = false;
        this.plans = [
            {
                name: 'Basic',
                price: '$29',
                duration: '/month',
                features: ['Access to gym floor', 'Locker room access', 'Free WiFi', '1 Guest pass/month'],
                recommended: false
            },
            {
                name: 'Premium',
                price: '$59',
                duration: '/month',
                features: ['All Basic features', 'Unlimited group classes', 'Sauna & Steam room', 'Towel service', '5 Guest passes/month'],
                recommended: true
            },
            {
                name: 'Elite',
                price: '$99',
                duration: '/month',
                features: ['All Premium features', 'Personal Trainer (2x/mo)', 'Nutrition consultation', 'Dedicated locker', 'Unlimited guest passes'],
                recommended: false
            }
        ];
    }
}
