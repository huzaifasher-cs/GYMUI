import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { GymService } from '../../services/gym.service';
import { User } from '../../models/user.model';
import { forkJoin } from 'rxjs';
import { ToastService } from '../../shared/services/toast.service';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [CommonModule, RouterModule, FormsModule],
    templateUrl: './dashboard.component.html',
    styles: []
})
export class DashboardComponent implements OnInit {
    private toastService = inject(ToastService);
    user: User | null = null;
    memberProfile: any = null;
    isLoading = true;
    currentView: 'dashboard' | 'addStaff' | 'addMember' | 'manageMembers' | 'manageSchedule' | 'manageTenants' | 'addTenant' = 'dashboard';
    upcomingClasses: any[] = [];
    recentActivity: any[] = [];
    tenantsList: any[] = [];
    isEditMode = false;
    currentEditingMemberId: number | null = null;

    // Management Data
    staffList: any[] = [];
    membersList: any[] = [];
    classList: any[] = [];

    // Form Objects
    staffForm = { firstName: '', lastName: '', email: '', role: 'Staff', password: 'Password123!', tenantId: 0 };
    memberForm: any = { firstName: '', lastName: '', email: '', phone: '', dateOfBirth: '2000-01-01', gender: 'Other', membershipPlanId: 0, tenantId: 0 };
    scheduleForm = { gymClassId: 0, dayOfWeek: 'Monday', startTime: '09:00', scheduledDate: '' };
    tenantForm = { name: '', contactEmail: '', contactPhone: '', address: '', city: '', country: '', subscriptionPlan: 'Basic' };

    constructor(
        private authService: AuthService,
        private gymService: GymService
    ) { }

    ngOnInit() {
        this.authService.currentUser.subscribe(user => {
            this.user = user;
            if (user) {
                this.loadDashboardData();
            }
        });
    }

    get isAdminOrStaff(): boolean {
        return this.authService.isStaff;
    }

    get isSuperAdmin(): boolean {
        return this.authService.isSuperAdmin;
    }

    loadDashboardData() {
        this.isLoading = true;

        if (this.authService.isMember) {
            this.gymService.getMemberProfile().subscribe({
                next: (member) => {
                    this.memberProfile = member;
                    if (member && member.id) {
                        this.fetchActivityData(member.id);
                    } else {
                        this.isLoading = false;
                    }
                },
                error: (err) => {
                    console.error('Error loading member profile', err);
                    this.isLoading = false;
                }
            });
        } else if (this.authService.isStaff) {
            // Load admin stats
            this.loadAdminStats();
        } else {
            this.isLoading = false;
        }
    }

    private loadAdminStats() {
        // If no tenantId and not SuperAdmin, we can't load specific stats
        if (!this.user?.tenantId && !this.isSuperAdmin) {
            this.isLoading = false;
            return;
        }

        // SuperAdmin can view all data, but for current dashboard implementation, 
        // we default to tenant 1 if no specific tenant is selected.
        const tenantId = this.user?.tenantId || 1;
        forkJoin({
            members: this.gymService.getAllMembers(tenantId),
            staff: this.gymService.getStaff(tenantId),
            classes: this.gymService.getGymClasses(tenantId)
        }).subscribe({
            next: (data) => {
                this.membersList = data.members;
                this.staffList = data.staff;
                this.classList = data.classes;
                this.isLoading = false;
            },
            error: (err) => {
                console.error('Error loading admin stats', err);
                this.isLoading = false;
            }
        });
    }

    switchView(view: any) {
        this.currentView = view;
        if (view === 'manageMembers' || view === 'manageSchedule') {
            this.loadAdminStats();
        } else if (view === 'manageTenants') {
            this.loadTenants();
        }
    }

    loadTenants() {
        this.isLoading = true;
        this.gymService.getTenants().subscribe({
            next: (data) => {
                this.tenantsList = data;
                this.isLoading = false;
            },
            error: (err) => {
                console.error('Error loading tenants', err);
                this.isLoading = false;
            }
        });
    }

    saveTenant() {
        this.isLoading = true;
        this.gymService.addTenant(this.tenantForm).subscribe({
            next: () => {
                this.toastService.success('Tenant added successfully!');
                this.switchView('manageTenants');
            },
            error: (err) => {
                this.toastService.error('Error adding tenant: ' + (err.error?.message || 'Unknown error'));
                this.isLoading = false;
            }
        });
    }

    saveStaff() {
        this.isLoading = true;
        this.staffForm.tenantId = this.user?.tenantId || 1;
        this.gymService.addStaff(this.staffForm).subscribe({
            next: () => {
                this.toastService.success('Staff added successfully!');
                this.switchView('dashboard');
                this.loadDashboardData();
            },
            error: (err) => {
                this.toastService.error('Error adding staff: ' + (err.error?.message || 'Unknown error'));
                this.isLoading = false;
            }
        });
    }

    saveMember() {
        this.isLoading = true;
        this.memberForm.tenantId = this.user?.tenantId || 1;

        if (this.isEditMode && this.currentEditingMemberId) {
            this.gymService.updateMember(this.currentEditingMemberId, this.memberForm).subscribe({
                next: () => {
                    this.toastService.success('Member updated successfully!');
                    this.cancelEdit();
                    this.loadDashboardData();
                },
                error: (err) => {
                    this.toastService.error('Error updating member: ' + (err.error?.message || 'Unknown error'));
                    this.isLoading = false;
                }
            });
        } else {
            this.gymService.addMember(this.memberForm).subscribe({
                next: () => {
                    this.toastService.success('Member registered successfully!');
                    this.switchView('dashboard');
                    this.loadDashboardData();
                },
                error: (err) => {
                    this.toastService.error('Error adding member: ' + (err.error?.message || 'Unknown error'));
                    this.isLoading = false;
                }
            });
        }
    }

    editMember(member: any) {
        this.isEditMode = true;
        this.currentEditingMemberId = member.id;
        this.memberForm = { ...member };
        // Ensure date is in YYYY-MM-DD format for input[type="date"]
        if (this.memberForm.dateOfBirth) {
            this.memberForm.dateOfBirth = new Date(this.memberForm.dateOfBirth).toISOString().split('T')[0];
        }
        this.switchView('addMember');
    }

    cancelEdit() {
        this.isEditMode = false;
        this.currentEditingMemberId = null;
        this.memberForm = { firstName: '', lastName: '', email: '', phone: '', dateOfBirth: '2000-01-01', gender: 'Other', membershipPlanId: 0, tenantId: 0 };
        this.switchView('dashboard');
    }

    saveSchedule() {
        this.isLoading = true;
        this.gymService.createSchedule(this.scheduleForm).subscribe({
            next: () => {
                this.toastService.success('Schedule created successfully!');
                this.switchView('dashboard');
                this.loadDashboardData();
            },
            error: (err) => {
                this.toastService.error('Error creating schedule: ' + (err.error?.message || 'Unknown error'));
                this.isLoading = false;
            }
        });
    }

    deleteMember(id: number) {
        if (confirm('Are you sure you want to delete this member?')) {
            this.isLoading = true;
            this.gymService.deleteMember(id).subscribe({
                next: () => {
                    this.toastService.success('Member deleted successfully');
                    this.loadAdminStats();
                },
                error: (err) => {
                    this.toastService.error('Error deleting member');
                    this.isLoading = false;
                }
            });
        }
    }

    fetchActivityData(memberId: number) {
        // Use user's tenantId or default to 1
        const tenantId = this.user?.tenantId || this.memberProfile?.tenantId || 1;
        forkJoin({
            bookings: this.gymService.getMemberBookings(memberId),
            payments: this.gymService.getMemberPayments(memberId),
            attendances: this.gymService.getMemberAttendances(memberId),
            allClasses: this.gymService.getGymClasses(tenantId)
        }).subscribe({
            next: (data) => {
                // Map Bookings to Upcoming Classes
                this.upcomingClasses = data.bookings
                    .filter(b => b.status === 'Confirmed')
                    .map(b => {
                        const gymClass = data.allClasses.find(c => c.id === b.gymClassId);
                        return {
                            id: b.id,
                            name: gymClass?.name || 'Gym Class',
                            time: new Date(b.bookingDate).toLocaleDateString() + ', ' + new Date(b.bookingDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                            duration: gymClass?.durationInMinutes ? `${gymClass.durationInMinutes}m` : '45m',
                            trainer: 'Assigned Trainer'
                        };
                    });

                // Map all to Recent Activity
                const activities: any[] = [];

                data.attendances.forEach(a => {
                    activities.push({
                        type: 'Check-in',
                        date: new Date(a.checkInTime).toLocaleString(),
                        location: 'Main Gym Floor',
                        timestamp: new Date(a.checkInTime).getTime()
                    });
                });

                data.payments.forEach(p => {
                    activities.push({
                        type: 'Payment',
                        date: new Date(p.paymentDate).toLocaleDateString(),
                        amount: `$${p.amount.toFixed(2)}`,
                        timestamp: new Date(p.paymentDate).getTime()
                    });
                });

                data.bookings.forEach(b => {
                    const gymClass = data.allClasses.find(c => c.id === b.gymClassId);
                    activities.push({
                        type: 'Class Booking',
                        date: new Date(b.bookingDate).toLocaleString(),
                        name: gymClass?.name || 'Class',
                        timestamp: new Date(b.bookingDate).getTime()
                    });
                });

                // Sort by timestamp desc
                this.recentActivity = activities
                    .sort((a, b) => b.timestamp - a.timestamp)
                    .slice(0, 10);

                this.isLoading = false;
            },
            error: (err) => {
                console.error('Error loading activity data', err);
                this.isLoading = false;
            }
        });
    }

    cancelBooking(bookingId: number) {
        if (confirm('Are you sure you want to cancel this booking?')) {
            this.isLoading = true;
            this.gymService.cancelBooking(bookingId).subscribe({
                next: () => {
                    this.toastService.success('Booking cancelled successfully.');
                    this.loadDashboardData();
                },
                error: (err) => {
                    console.error('Error cancelling booking', err);
                    this.toastService.error('Could not cancel booking. Please try again.');
                    this.isLoading = false;
                }
            });
        }
    }
}
