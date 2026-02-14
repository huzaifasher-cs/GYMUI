import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-payment',
    standalone: true,
    imports: [CommonModule, RouterModule, FormsModule],
    templateUrl: './payment.component.html'
})
export class PaymentComponent implements OnInit {
    planName: string = '';
    price: string = '';
    planId: number | null = null;

    cardNumber: string = '';
    expiryDate: string = '';
    cvv: string = '';
    cardHolder: string = '';

    isProcessing: boolean = false;
    paymentSuccess: boolean = false;

    constructor(
        private route: ActivatedRoute,
        public router: Router
    ) { }

    ngOnInit() {
        this.route.queryParams.subscribe(params => {
            this.planName = params['planName'] || 'Premium';
            this.price = params['price'] || '$59';
            this.planId = params['planId'] ? +params['planId'] : null;
        });
    }

    processPayment() {
        this.isProcessing = true;

        // Simulate API call
        setTimeout(() => {
            this.isProcessing = false;
            this.paymentSuccess = true;

            // Navigate to dashboard after success
            setTimeout(() => {
                this.router.navigate(['/dashboard']);
            }, 3000);
        }, 2000);
    }
}
