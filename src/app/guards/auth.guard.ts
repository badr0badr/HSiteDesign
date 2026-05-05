import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { ShareService } from '../Services/share.service';
import { User } from '../interface/auth';

export const authGuard: CanActivateFn = (route, state) => {
  let _Router = inject(Router);
  let _Share = inject(ShareService);
  let _User: User = undefined!;
  _Share.User.subscribe((e) => { _User = e; });
  if (localStorage.getItem('token')) {
    if (_User.id)
      return true;
  else {
    _Router.navigate(['/login']);
    return false;
  }
}
else
{
  _Router.navigate(['/login']);
  return false;
}
};
