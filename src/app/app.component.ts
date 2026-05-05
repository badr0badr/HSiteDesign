import { from } from 'rxjs';
import { Router,NavigationEnd,ActivatedRoute } from  '@angular/router';
import { filter,map,mergeMap } from 'rxjs/operators';
import { Component } from '@angular/core';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  title = 'HSiteDesign';
  showFooter: boolean = true;
  constructor(private router: Router, private activatedRoute: ActivatedRoute) {
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        map(() => this.activatedRoute),
        map((route) => {
          while (route.firstChild) {
            route = route.firstChild;
          }
          return route;
        }),
        mergeMap((route) => route.data)
      )
      .subscribe((data) => {
        this.showFooter = !data['hideFooter'];
      });
  } 
}
