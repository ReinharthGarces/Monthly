import { CanActivateFn } from '@angular/router';

export const monthOpenGuard: CanActivateFn = (route, state) => {
  return true;
};
