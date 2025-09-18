import { Dialog } from '@angular/cdk/dialog';
import { Component, inject, Injectable } from '@angular/core';
import {
  provideRouter,
  Router,
  RouterLink,
  withViewTransitions,
  type Route,
} from '@angular/router';

@Component({
  template: 'dialog content',
  selector: 'app-dialog-content',
})
export class DialogContentComponent {}

@Injectable({ providedIn: 'root' })
export class MyService {
  private _dialogService = inject(Dialog);
  private readonly _router = inject(Router);
  async handleNavigation() {
    await this._router.navigate(['/route1']);
    console.log('OPEN DIALOG');
    const d = this._dialogService.open(DialogContentComponent);
    setTimeout(() => {
      d.close();
    }, 2000);
  }
}

@Component({
  selector: 'app-route2',
  template: `THIS IS ROUTE 2 <br /><br /><br />
    <button routerLink="/route1">go to route1</button>
    <button (click)="s.handleNavigation()">Navigate with dialog</button>`,
  imports: [RouterLink],
})
class Route2Component {
  readonly s = inject(MyService);
}

@Component({
  selector: 'app-route1',
  template: `THIS IS ROUTE 1 <br /><br /><br />
    <button routerLink="/route2">go to route2</button>

    <div style="height: 100vh; width: 100px; background: lightsteelblue">very long div</div> `,
  imports: [RouterLink],
})
class Route1Component {}

const routes: Route[] = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: '/route1',
  },
  {
    path: 'route1',
    component: Route1Component,
  },
  {
    path: 'route2',
    component: Route2Component,
  },
];

export const provideAppRouting = () => {
  return [provideRouter(routes, withViewTransitions())];
};
