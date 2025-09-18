import { Dialog } from '@angular/cdk/dialog';
import { Component, inject, TemplateRef, viewChild } from '@angular/core';
import {
  provideRouter,
  Router,
  RouterLink,
  withViewTransitions,
  type Route,
} from '@angular/router';

@Component({
  selector: 'app-route2',
  template: `THIS IS ROUTE 2 <br /><br /><br />
    <button routerLink="/route1">go to route1</button>
    <button (click)="mock()">mock</button>
    <ng-template #testTpl>I AM A TEST TEMPLATE </ng-template> `,
  imports: [RouterLink],
})
class Route2Component {
  readonly tpl = viewChild.required<TemplateRef<unknown>>('testTpl');
  private _dialogService = inject(Dialog);
  private readonly _router = inject(Router);

  async mock() {
    await this._router.navigate(['/route1']);
    this._open1();
  }

  private _open1() {
    const d = this._dialogService.open(this.tpl());
    setTimeout(() => {
      d.close();
    }, 2000);
  }
}

@Component({
  selector: 'app-route1',
  template: `THIS IS ROUTE 1 <br /><br /><br />
    <button routerLink="/route2">go to route2</button>

    <div style="height: 100vh; width: 100px; background: lightsteelblue">
      very long div
    </div> `,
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
