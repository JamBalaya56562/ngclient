import { inject } from '@angular/core';
import { CanActivateChildFn, Router } from '@angular/router';
import { LoginAccessState } from '../states/login-access.state';

/** Sends the restricted login to the start page instead of to a page it can not use, such as from a bookmark */
export const LoginAccessGuard: CanActivateChildFn = (_route, state) =>
  inject(LoginAccessState).canOpen(state.url) || inject(Router).createUrlTree(['/']);
