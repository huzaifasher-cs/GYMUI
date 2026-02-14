import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { ToastService } from '../shared/services/toast.service';

export const roleGuard: CanActivateFn = (route, state) => {
    const authService = inject(AuthService);
    const router = inject(Router);
    const toastService = inject(ToastService);

    const expectedRoles = route.data['roles'] as string[];

    if (!authService.isAuthenticated) {
        return router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });
    }

    if (authService.hasRole(expectedRoles)) {
        return true;
    }

    toastService.error('You do not have permission to access this page.');
    return router.createUrlTree(['/dashboard']);
};
