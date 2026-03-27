import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ArticleSummary, ArticleDetail } from '../models/article.model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ArticleService {
  private http = inject(HttpClient);
  private api = environment.apiUrl;

  getArticles(page = 1, perPage = 12, tag?: string): Observable<ArticleSummary[]> {
    let params = new HttpParams().set('page', page).set('perPage', perPage);
    if (tag) params = params.set('tag', tag);
    return this.http.get<ArticleSummary[]>(`${this.api}/articles`, { params });
  }

  getArticleById(id: number): Observable<ArticleDetail> {
    return this.http.get<ArticleDetail>(`${this.api}/articles/${id}`);
  }
}
