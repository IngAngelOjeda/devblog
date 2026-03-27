import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  template: `
    <nav class="navbar">
      <a routerLink="/articles" class="navbar-brand">
        <span>&lt;/&gt;</span> DevBlog
      </a>
      <a routerLink="/articles" style="color: #94a3b8; font-size: 0.9rem;">Articles</a>
    </nav>
  `
})
export class NavbarComponent {}
