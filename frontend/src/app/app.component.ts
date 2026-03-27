import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent],
  template: `
    <div style="min-height: 100vh; display: flex; flex-direction: column;">
      <app-navbar />
      <main style="flex: 1;">
        <router-outlet />
      </main>
      <footer>DevBlog · Powered by <a href="https://dev.to" target="_blank" style="color: #818cf8;">DEV.to</a> API</footer>
    </div>
  `
})
export class AppComponent {}