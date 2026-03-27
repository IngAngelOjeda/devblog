export interface ArticleSummary {
  id: number;
  title: string;
  description: string;
  url: string;
  coverImage: string | null;
  socialImage: string | null;
  readablePublishDate: string;
  readingTimeMinutes: number;
  tagList: string[];
  positiveReactionsCount: number;
  commentsCount: number;
  user: {
    name: string;
    username: string;
    profileImage: string | null;
  } | null;
}

export interface ArticleDetail extends ArticleSummary {
  bodyHtml: string;
}