export interface Member {
    id?: number;
    tenantId?: number;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    dateOfBirth: string;
    gender: string;
    address?: string;
    city?: string;
    state?: string;
    zipCode?: string;
    emergencyContactName?: string;
    emergencyContactPhone?: string;
    profileImageUrl?: string;
    joinDate?: string;
    status?: string;
    height?: number;
    weight?: number;
    bmi?: number;
    medicalConditions?: string;
    fitnessGoals?: string;
    bloodGroup?: string;
    membershipNumber?: string;
}

export interface MembershipPlan {
    id?: number;
    tenantId?: number;
    name: string;
    description?: string;
    price: number;
    durationInDays: number;
    durationType: string;
    hasPersonalTrainer?: boolean;
    hasDietPlan?: boolean;
    hasLockerAccess?: boolean;
    hasSaunaAccess?: boolean;
    hasSwimmingPoolAccess?: boolean;
    maxClassesPerWeek?: number;
    isActive?: boolean;
}

export interface MembershipSubscription {
    id?: number;
    memberId: number;
    membershipPlanId: number;
    startDate: string;
    endDate: string;
    status: string;
    autoRenew?: boolean;
    remainingSessions?: number;
    price: number;
}

export interface GymClass {
    id?: number;
    tenantId?: number;
    name: string;
    description?: string;
    category: string;
    difficultyLevel: string;
    maxCapacity: number;
    durationInMinutes: number;
    trainerId?: string;
    isActive?: boolean;
    imageUrl?: string;
}

export interface ClassSchedule {
    id?: number;
    gymClassId: number;
    trainerId?: string;
    scheduledDate: string;
    startTime: string;
    endTime: string;
    room?: string;
    status?: string;
    currentBookings?: number;
}

export interface Attendance {
    id?: number;
    memberId: number;
    checkInTime: string;
    checkOutTime?: string;
    entryMethod?: string;
    duration?: number;
}

export interface Payment {
    id?: number;
    tenantId?: number;
    memberId: number;
    membershipSubscriptionId?: number;
    amount: number;
    paymentMethod: string;
    transactionId?: string;
    status: string;
    paymentDate: string;
    receiptUrl?: string;
}
