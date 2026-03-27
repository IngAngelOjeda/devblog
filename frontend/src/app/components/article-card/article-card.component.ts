import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ArticleSummary } from '../../models/article.model';

@Component({
  selector: 'app-article-card',
  standalone: true,
  imports: [RouterLink],
  template: `
    <a class="card" [routerLink]="['/articles', article.id]">
      <div class="card-image">
        @if (article.coverImage || article.socialImage) {
          <img [src]="article.coverImage ?? article.socialImage!" [alt]="article.title" />
        } @else {
          <span class="card-image-placeholder">&lt;/&gt;</span>
        }
      </div>
      <div class="card-body">
        <div class="card-tags">
          @for (tag of (article.tagList ?? []).slice(0, 3); track tag) {
            <span class="tag-pill">#{{ tag }}</span>
          }
        </div>
        <h2 class="card-title">{{ article.title }}</h2>
        <p class="card-desc">{{ article.description }}</p>
        <div class="card-footer">
          <div class="card-author">
            @if (article.user?.profileImage) {
              <img [src]="article.user!.profileImage!" [alt]="article.user!.name" />
            }
            <span>{{ article.user?.name ?? 'Unknown' }}</span>
          </div>
          <div class="card-meta">
            <span>{{ article.readingTimeMinutes }} min</span>
            <span>{{ article.positiveReactionsCount }} ♥</span>
          </div>
        </div>
      </div>
    </a>
  `
})
export class ArticleCardComponent {
  @Input({ required: true }) article!: ArticleSummary;
}