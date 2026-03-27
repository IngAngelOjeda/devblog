package com.devblog.service;

import com.devblog.model.ArticleDetail;
import com.devblog.model.ArticleSummary;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.Arrays;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ArticleService {

    private final RestClient restClient;

    @Cacheable(value = "articles", key = "#page + '-' + #perPage + '-' + #tag")
    public List<ArticleSummary> getArticles(int page, int perPage, String tag) {
        String uri = "/articles?page=" + page + "&per_page=" + perPage;
        if (tag != null && !tag.isBlank()) {
            uri += "&tag=" + tag;
        }

        ArticleSummary[] articles = restClient.get()
                .uri(uri)
                .retrieve()
                .body(ArticleSummary[].class);

        return articles != null ? Arrays.asList(articles) : List.of();
    }

    @Cacheable(value = "article", key = "#id")
    public ArticleDetail getArticleById(int id) {
        return restClient.get()
                .uri("/articles/" + id)
                .retrieve()
                .body(ArticleDetail.class);
    }
}
