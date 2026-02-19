import { CanActivateFn } from '@angular/router';

export const isConnectGuard: CanActivateFn = (route, state) => {
  return true;
};
