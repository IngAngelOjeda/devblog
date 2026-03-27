package com.devblog.controller;

import com.devblog.model.ArticleDetail;
import com.devblog.model.ArticleSummary;
import com.devblog.service.ArticleService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/articles")
@RequiredArgsConstructor
public class ArticleController {

    private final ArticleService articleService;

    @GetMapping
    public List<ArticleSummary> getArticles(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "12") int perPage,
            @RequestParam(required = false) String tag) {
        return articleService.getArticles(page, perPage, tag);
    }

    @GetMapping("/{id}")
    public ArticleDetail getArticleById(@PathVariable int id) {
        return articleService.getArticleById(id);
    }
}