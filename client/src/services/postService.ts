import api from "./api";
import {
  Post,
  Comment,
  PostResponse,
  SinglePostResponse,
  CommentResponse,
  SharePostResponse,
  UpdatePostResponse,
  LikeResponse,
  UserMod,
} from "../types";

// =============================================
// INTERFACES
// =============================================
export type FeedSort = "latest" | "popular";

interface GetPostsParams {
  page?: number;
  limit?: number;
  category?: string;
  tag?: string;
  sort?: FeedSort;
}

export interface FeedPage {
  posts: Post[];
  total: number;
  pages: number;
}

// The feed endpoint returns `author.id`, a likes *count*, and pagination
// under `pagination`. Normalise once here so components see one Post shape.
type RawFeedPost = Omit<Post, "author" | "likes"> & {
  author: (Partial<UserMod> & { id?: string }) | null;
  likes: Post["likes"] | number;
};

const normalizeFeedPost = (raw: RawFeedPost): Post => ({
  ...raw,
  author: raw.author
    ? ({ ...raw.author, _id: raw.author._id ?? raw.author.id } as UserMod)
    : null,
  likes: Array.isArray(raw.likes) ? raw.likes : [],
  likesCount: typeof raw.likes === "number" ? raw.likes : raw.likes?.length,
  tags: raw.tags ?? [],
  shares: Array.isArray(raw.shares) ? raw.shares : [],
  shareCount: raw.shareCount ?? 0,
});

interface GetSharedPostsResponse {
  posts: Post[];
  total: number;
  pages: number;
}

// =============================================
// POST CRUD OPERATIONS
// =============================================
export const getPosts = async (
  params: GetPostsParams = {},
  signal?: AbortSignal,
): Promise<FeedPage> => {
  const response = await api.get("/content/getPost", { params, signal });
  const data = response.data ?? {};
  return {
    posts: (data.posts ?? []).map(normalizeFeedPost),
    total: data.pagination?.total ?? 0,
    pages: Math.max(1, data.pagination?.totalPages ?? 1),
  };
};

// Categories come from the server so the feed filter, the post forms and the
// database enum can never drift apart again.
let categoriesCache: Promise<string[]> | null = null;
export const getCategories = (): Promise<string[]> => {
  if (!categoriesCache) {
    categoriesCache = api
      .get<{ categories: string[] }>("/content/categories")
      .then((res) => res.data.categories ?? [])
      .catch((error) => {
        categoriesCache = null; // allow a retry on the next call
        throw error;
      });
  }
  return categoriesCache;
};

export const getPostById = async (
  postId: string,
): Promise<SinglePostResponse> => {
  try {
    const response = await api.get<SinglePostResponse>(
      `/content/post/${postId}`,
    );

    return response.data;
  } catch (error) {
    console.error(`Error fetching post ${postId}:`, error);
    throw error;
  }
};

export interface TopTag {
  name: string;
  count: number;
}

/** The most-used tags across all posts. */
export const getTopTags = async (limit = 10): Promise<TopTag[]> => {
  const response = await api.get<{ tags: TopTag[] }>("/content/tags", {
    params: { limit },
  });
  return response.data.tags ?? [];
};

export const createPost = async (postData: Partial<Post>): Promise<Post> => {
  try {
    const response = await api.post<{ post: Post }>("/content/post", postData);
    return response.data.post;
  } catch (error) {
    console.error("Error creating post:", error);
    throw error;
  }
};

export const updatePost = async (
  postId: string,
  postData: Partial<Post>,
): Promise<UpdatePostResponse> => {
  try {
    const response = await api.put<UpdatePostResponse>(
      `/content/edit/${postId}`,
      postData,
    );
    return response.data;
  } catch (error) {
    console.error(`Error updating post ${postId}:`, error);
    throw error;
  }
};

export const deletePost = async (postId: string): Promise<void> => {
  try {
    await api.delete(`/content/post/${postId}`);
  } catch (error) {
    console.error(`Error deleting post ${postId}:`, error);
    throw error;
  }
};

// =============================================
// POST INTERACTIONS (LIKE/UNLIKE)
// =============================================
export const likePost = async (postId: string): Promise<LikeResponse> => {
  try {
    const response = await api.post<LikeResponse>(`/content/like/${postId}`);
    return response.data;
  } catch (error) {
    console.error(`Error liking post ${postId}:`, error);
    throw error;
  }
};

export const unlikePost = async (postId: string): Promise<LikeResponse> => {
  try {
    const response = await api.post<LikeResponse>(`/content/unlike/${postId}`);
    return response.data;
  } catch (error) {
    console.error(`Error unliking post ${postId}:`, error);
    throw error;
  }
};

// =============================================
// POST SHARING OPERATIONS
// =============================================
export const sharePost = async (postId: string): Promise<SharePostResponse> => {
  try {
    const response = await api.post<SharePostResponse>(
      `/content/posts/${postId}/share`,
    );
    return response.data;
  } catch (error) {
    console.error(`Error sharing post ${postId}:`, error);
    throw error;
  }
};

export const unsharePost = async (
  postId: string,
): Promise<SharePostResponse> => {
  try {
    const response = await api.delete<SharePostResponse>(
      `/content/share/${postId}`,
    );
    return response.data;
  } catch (error) {
    console.error(`Error unsharing post ${postId}:`, error);
    throw error;
  }
};

export const getSharedPosts = async (
  userId?: string,
  params: GetPostsParams = {},
): Promise<GetSharedPostsResponse> => {
  try {
    const endpoint = userId
      ? `/content/user/${userId}/shared-posts`
      : "/content/shared-posts";

    const response = await api.get<GetSharedPostsResponse>(endpoint, {
      params,
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching shared posts:", error);
    throw error;
  }
};

// =============================================
// COMMENT OPERATIONS
// =============================================
export const getComments = async (postId: string): Promise<CommentResponse> => {
  try {
    const response = await api.get<CommentResponse>(
      `/content/comments/${postId}`,
    );
    return response.data;
  } catch (error) {
    console.error(`Error fetching comments for post ${postId}:`, error);
    throw error;
  }
};

export const addComment = async (
  postId: string,
  comment: string,
): Promise<CommentResponse> => {
  try {
    const response = await api.post<CommentResponse>(
      `/content/comment/${postId}`,
      { comment },
    );
    return response.data;
  } catch (error) {
    console.error(`Error adding comment to post ${postId}:`, error);
    throw error;
  }
};

export const updateComment = async (
  postId: string,
  commentId: string,
  comment: string,
): Promise<CommentResponse> => {
  try {
    const response = await api.put<CommentResponse>(
      `/content/comment/${postId}/${commentId}`,
      { comment },
    );
    return response.data;
  } catch (error) {
    console.error(`Error updating comment ${commentId}:`, error);
    throw error;
  }
};

export const deleteComment = async (
  postId: string,
  commentId: string,
): Promise<void> => {
  try {
    await api.delete(`/content/comment/${postId}/${commentId}`);
  } catch (error) {
    console.error(`Error deleting comment ${commentId}:`, error);
    throw error;
  }
};

// =============================================
// SEARCH & USER POSTS
// =============================================
export const searchPosts = async (
  query: string,
  params: GetPostsParams = {},
): Promise<{ posts: Post[]; total: number; pages: number }> => {
  try {
    const response = await api.get<{
      posts?: RawFeedPost[];
      totalPosts?: number;
      totalPages?: number;
    }>(`/content/search`, {
      params: {
        q: query,
        ...params,
      },
    });
    const posts = (response.data.posts ?? []).map(normalizeFeedPost);
    return {
      posts,
      total: response.data.totalPosts ?? posts.length,
      pages: Math.max(1, response.data.totalPages ?? 1),
    };
  } catch (error) {
    console.error(`Error searching posts with query "${query}":`, error);
    throw error;
  }
};

export const getUserPosts = async (
  userId: string,
  params: GetPostsParams = {},
): Promise<PostResponse> => {
  try {
    const response = await api.get<PostResponse>(
      `/content/user/posts/${userId}`,
      { params },
    );
    const raw = response.data.posts as unknown;
    return {
      ...response.data,
      posts: Array.isArray(raw)
        ? (raw as RawFeedPost[]).map(normalizeFeedPost)
        : [],
    } as unknown as PostResponse;
  } catch (error) {
    console.error(`Error fetching posts for user ${userId}:`, error);
    throw error;
  }
};
