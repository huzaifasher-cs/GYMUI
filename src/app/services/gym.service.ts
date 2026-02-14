import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MembershipPlan, GymClass, ClassSchedule, Member } from '../models/member.model';

@Injectable({
    providedIn: 'root'
})
export class GymService {
    private apiUrl = 'https://localhost:7233/api';

    constructor(private http: HttpClient) { }

    getMemberProfile(): Observable<Member> {
        return this.http.get<Member>(`${this.apiUrl}/Members/me`);
    }

    // Membership Plans
    getMembershipPlans(tenantId: number = 1): Observable<MembershipPlan[]> {
        return this.http.get<MembershipPlan[]>(`${this.apiUrl}/MembershipPlans/tenant/${tenantId}`);
    }

    getMembershipPlan(id: number): Observable<MembershipPlan> {
        return this.http.get<MembershipPlan>(`${this.apiUrl}/MembershipPlans/${id}`);
    }

    // Gym Classes
    getGymClasses(tenantId: number = 1): Observable<GymClass[]> {
        return this.http.get<GymClass[]>(`${this.apiUrl}/GymClasses/tenant/${tenantId}`);
    }

    getGymClass(id: number): Observable<GymClass> {
        return this.http.get<GymClass>(`${this.apiUrl}/GymClasses/${id}`);
    }

    // Class Schedules
    getClassSchedules(tenantId: number = 1): Observable<ClassSchedule[]> {
        return this.http.get<ClassSchedule[]>(`${this.apiUrl}/ClassSchedules/tenant/${tenantId}/upcoming`);
    }

    getClassSchedulesByClass(gymClassId: number): Observable<ClassSchedule[]> {
        return this.http.get<ClassSchedule[]>(`${this.apiUrl}/ClassSchedules/class/${gymClassId}`);
    }

    getClassSchedule(id: number): Observable<ClassSchedule> {
        return this.http.get<ClassSchedule>(`${this.apiUrl}/ClassSchedules/${id}`);
    }

    // Book a class
    bookClass(scheduleId: number, memberId: number, gymClassId: number): Observable<any> {
        return this.http.post(`${this.apiUrl}/ClassBookings`, {
            classScheduleId: scheduleId,
            memberId: memberId,
            gymClassId: gymClassId,
            status: 'Confirmed'
        });
    }

    getMemberBookings(memberId: number): Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}/ClassBookings/member/${memberId}`);
    }

    getMemberPayments(memberId: number): Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}/Payments/member/${memberId}`);
    }

    getMemberAttendances(memberId: number): Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}/Attendances/member/${memberId}`);
    }

    cancelBooking(id: number): Observable<any> {
        return this.http.post(`${this.apiUrl}/ClassBookings/${id}/cancel`, {});
    }

    // Member Management
    getAllMembers(tenantId: number): Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}/Members/tenant/${tenantId}`);
    }

    addMember(member: any): Observable<any> {
        return this.http.post(`${this.apiUrl}/Members`, member);
    }

    updateMember(id: number, member: any): Observable<any> {
        return this.http.put(`${this.apiUrl}/Members/${id}`, member);
    }

    deleteMember(id: number): Observable<any> {
        return this.http.delete(`${this.apiUrl}/Members/${id}`);
    }

    // Staff/User Management
    getStaff(tenantId: number): Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}/Users/tenant/${tenantId}`);
    }

    addStaff(staff: any): Observable<any> {
        // Staff are essentially users with specific roles
        // Usually we use a registration endpoint or a specific user creation endpoint
        return this.http.post(`${this.apiUrl}/Auth/register`, staff);
    }

    // Tenant Management (SuperAdmin)
    getTenants(): Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}/Tenants`);
    }

    addTenant(tenant: any): Observable<any> {
        return this.http.post(`${this.apiUrl}/Tenants`, tenant);
    }

    // Schedule Management
    createSchedule(schedule: any): Observable<any> {
        return this.http.post(`${this.apiUrl}/ClassSchedules`, schedule);
    }
}
