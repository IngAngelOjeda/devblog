import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ArticleCardComponent } from '../article-card/article-card.component';
import { ArticleService } from '../../services/article.service';
import { ArticleSummary } from '../../models/article.model';

const POPULAR_TAGS = ['javascript', 'typescript', 'python', 'java', 'webdev',
                      'angular', 'react', 'springboot', 'devops', 'beginners'];

@Component({
  selector: 'app-article-list',
  standalone: true,
  imports: [ArticleCardComponent],
  template: `
    <div class="container">
      <div class="page-header">
        <h1>Programming Articles</h1>
        <p>Sourced from the DEV.to community</p>
      </div>

      <div class="tag-filter">
        @for (tag of tags; track tag) {
          <button class="tag-btn" [class.active]="selectedTag() === tag" (click)="selectTag(tag)">
            #{{ tag }}
          </button>
        }
        @if (selectedTag()) {
          <button class="tag-btn clear" (click)="selectTag(null)">✕ clear</button>
        }
      </div>

      @if (loading()) {
        <div class="articles-grid">
          @for (i of skeletons; track i) {
            <div class="skeleton" style="height: 320px;"></div>
          }
        </div>
      } @else if (error()) {
        <div class="error-box">{{ error() }}</div>
      } @else if (articles().length === 0) {
        <p class="empty-msg">No articles found for this tag.</p>
      } @else {
        <div class="articles-grid">
          @for (article of articles(); track article.id) {
            <app-article-card [article]="article" />
          }
        </div>
        <div class="pagination">
          <button class="page-btn" [disabled]="page() === 1" (click)="goToPage(page() - 1)">
            ← Previous
          </button>
          <span style="color: #64748b; font-size: 0.9rem;">Page {{ page() }}</span>
          <button class="page-btn" (click)="goToPage(page() + 1)">
            Next →
          </button>
        </div>
      }
    </div>
  `
})
export class ArticleListComponent implements OnInit {
  private articleService = inject(ArticleService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  articles = signal<ArticleSummary[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);
  page = signal(1);
  selectedTag = signal<string | null>(null);
  tags = POPULAR_TAGS;
  skeletons = [1, 2, 3, 4, 5, 6];

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.page.set(Number(params['page'] ?? 1));
      this.selectedTag.set(params['tag'] ?? null);
      this.loadArticles();
    });
  }

  loadArticles(): void {
    this.loading.set(true);
    this.error.set(null);
    this.articleService.getArticles(this.page(), 12, this.selectedTag() ?? undefined).subscribe({
      next: articles => { this.articles.set(articles); this.loading.set(false); },
      error: () => { this.error.set('Failed to load articles. Is the backend running?'); this.loading.set(false); }
    });
  }

  selectTag(tag: string | null): void {
    this.router.navigate([], { queryParams: { tag, page: 1 }, queryParamsHandling: 'merge' });
  }

  goToPage(p: number): void {
    this.router.navigate([], { queryParams: { page: p }, queryParamsHandling: 'merge' });
  }
}
