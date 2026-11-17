export type Tweet = {
  id: string;
  parentId: string | null;
  content: string;
  authorId: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  author: {
    id: string;
    username: string;
    displayName: string;
    avatarUrl: string | null;
  };
  totalLikes: number;
  isLiked: boolean;
};

export type GetTweetsResponse = {
  success: boolean;
  data: Tweet[];
};
