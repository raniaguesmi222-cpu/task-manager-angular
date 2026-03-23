import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
    const auth = inject(AuthService);
    const router = inject(Router);

    if (auth.isLoggedIn()) {
        return true; // Allow navigation
    }

    // Redirect to dashboard, preserve the URL the user tried to visit
    return router.createUrlTree(['/dashboard'], {
        queryParams: { returnUrl: state.url }
    });
};
