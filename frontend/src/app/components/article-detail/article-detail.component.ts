import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { ArticleService } from '../../services/article.service';
import { ArticleDetail } from '../../models/article.model';

@Component({
  selector: 'app-article-detail',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="detail-container">
      <a class="back-link" routerLink="/articles">← Back to articles</a>

      @if (loading()) {
        <div class="skeleton" style="height: 2rem; margin-bottom: 1rem;"></div>
        <div class="skeleton" style="height: 400px;"></div>
      }
      @if (error()) {
        <div class="error-box">{{ error() }}</div>
      }
      @if (article(); as a) {
        @if (a.coverImage) {
          <img class="detail-cover" [src]="a.coverImage" [alt]="a.title" />
        }

        <div class="detail-tags">
          @for (tag of (a.tagList ?? []); track tag) {
            <a class="detail-tag" [routerLink]="['/articles']" [queryParams]="{tag: tag}">
              #{{ tag }}
            </a>
          }
        </div>

        <h1 class="detail-title">{{ a.title }}</h1>

        <div class="detail-author-row">
          @if (a.user?.profileImage) {
            <img [src]="a.user!.profileImage!" [alt]="a.user!.name" />
          }
          <div>
            <div class="detail-author-name">{{ a.user?.name ?? 'Unknown' }}</div>
            <div class="detail-author-meta">
              {{ a.readablePublishDate }} · {{ a.readingTimeMinutes }} min read
            </div>
          </div>
          <div class="detail-stats">
            <span>{{ a.positiveReactionsCount }} ♥</span>
            <span>{{ a.commentsCount }} 💬</span>
          </div>
        </div>

        <div class="detail-body" [innerHTML]="safeBody()"></div>

        <a [href]="a.url" target="_blank" rel="noopener" class="devto-link">
          Read original on DEV.to →
        </a>
      }
    </div>
  `
})
export class ArticleDetailComponent implements OnInit {
  private articleService = inject(ArticleService);
  private route = inject(ActivatedRoute);
  private sanitizer = inject(DomSanitizer);

  article = signal<ArticleDetail | null>(null);
  safeBody = signal<SafeHtml>('');
  loading = signal(true);
  error = signal<string | null>(null);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.articleService.getArticleById(id).subscribe({
      next: a => {
        this.article.set(a);
        this.safeBody.set(this.sanitizer.bypassSecurityTrustHtml(a.bodyHtml ?? ''));
        this.loading.set(false);
      },
      error: () => { this.error.set('Article not found.'); this.loading.set(false); }
    });
  }
}
