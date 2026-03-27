package com.devblog.model;

import com.fasterxml.jackson.annotation.JsonAlias;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import lombok.Data;

import java.util.ArrayList;
import java.util.List;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class ArticleSummary {

    private int id;
    private String title;
    private String description;
    private String url;

    @JsonAlias("cover_image")
    private String coverImage;

    @JsonAlias("social_image")
    private String socialImage;

    @JsonAlias("readable_publish_date")
    private String readablePublishDate;

    @JsonAlias("reading_time_minutes")
    private int readingTimeMinutes;

    @JsonAlias("tag_list")
    @JsonDeserialize(using = TagListDeserializer.class)
    private List<String> tagList = new ArrayList<>();

    @JsonAlias("positive_reactions_count")
    private int positiveReactionsCount;

    @JsonAlias("comments_count")
    private int commentsCount;

    private User user;

    @Data
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class User {
        private String name;
        private String username;

        @JsonAlias("profile_image_90")
        private String profileImage;
    }
}
