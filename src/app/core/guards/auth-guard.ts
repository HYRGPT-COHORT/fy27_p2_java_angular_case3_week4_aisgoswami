import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivateFn, Router, RouterStateSnapshot, UrlTree } from '@angular/router';

type UserRole = 'Project Owner' | 'Assignee';

export const authGuard: CanActivateFn = (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot
): boolean | UrlTree => {
  const router = inject(Router);

  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  const storedRole = localStorage.getItem('role');

  const userRole: UserRole | null =
    storedRole === 'Project Owner' || storedRole === 'Assignee' ? storedRole : null;

  const expectedRole = route.data['role'] as UserRole | undefined;

  if (!isLoggedIn || !userRole) {
    return router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });
  }

  if (!expectedRole || userRole === expectedRole) return true;

  return userRole === 'Project Owner'
    ? router.createUrlTree(['/owner/dashboard'])
    : router.createUrlTree(['/assignee/dashboard']);
};