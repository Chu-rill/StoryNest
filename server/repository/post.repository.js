const Post = require("../model/post.model");
const mongoose = require("mongoose");
class PostRepository {
  async createPost(postData) {
    return await Post.create(postData);
  }

  async findPostById(id) {
    return await Post.findById(id)
      .populate({
        path: "author",
        select: "username profilePicture bio",
      })
      .populate({
        path: "comments.author",
        select: "username profilePicture",
      });
  }

  async getAllPosts(query) {
    const { page = 1, limit = 10, category, tag, sort = "latest" } = query;
    const skip = (page - 1) * limit;

    let findQuery = {};

    if (category) {
      findQuery.category = category;
    }

    if (tag) {
      findQuery.tags = tag;
    }

    let posts;
    if (sort === "popular") {
      // Rank by likes, then shares, then recency. Likes live in an array, so
      // their count has to be computed in an aggregation before sorting.
      posts = await Post.aggregate([
        { $match: findQuery },
        { $addFields: { likesCount: { $size: { $ifNull: ["$likes", []] } } } },
        { $sort: { likesCount: -1, shareCount: -1, createdAt: -1 } },
        { $skip: skip },
        { $limit: parseInt(limit) },
      ]);
      posts = await Post.populate(posts, {
        path: "author",
        select: "username profilePicture bio",
      });
    } else {
      posts = await Post.find(findQuery)
        .skip(skip)
        .limit(parseInt(limit))
        .sort({ createdAt: -1 })
        .populate({
          path: "author",
          select: "username profilePicture bio",
        });
    }

    const total = await Post.countDocuments(findQuery);

    return {
      posts,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: parseInt(page),
    };
  }

  async updatePost(id, updateData, userId) {
    const post = await Post.findById(id);

    // Check if post exists
    if (!post) {
      throw new Error("Post not found");
    }

    // Check if user is the author
    if (post.author.toString() !== userId.toString()) {
      throw new Error("Unauthorized - only the author can update this post");
    }

    return await Post.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });
  }

  async deletePost(id, userId) {
    const post = await Post.findById(id);

    // Check if post exists
    if (!post) {
      throw new Error("Post not found");
    }

    // Check if user is the author
    if (post.author.toString() !== userId.toString()) {
      throw new Error("Unauthorized - only the author can delete this post");
    }

    return await Post.findByIdAndDelete(id);
  }

  // $addToSet / $pull are idempotent, so double-clicks and retries can't
  // double-count, and returning the updated document gives the true count.
  async likePost(postId, userId) {
    const post = await Post.findByIdAndUpdate(
      postId,
      { $addToSet: { likes: userId } },
      { new: true }
    );
    if (!post) throw new Error("Post not found");
    return post;
  }

  async unlikePost(postId, userId) {
    const post = await Post.findByIdAndUpdate(
      postId,
      { $pull: { likes: userId } },
      { new: true }
    );
    if (!post) throw new Error("Post not found");
    return post;
  }

  async addComment(postId, userId, commentContent) {
    let comment = {
      text: commentContent,
      author: userId,
      createdAt: new Date(),
    };

    const updatedPost = await Post.findByIdAndUpdate(
      postId,
      { $push: { comments: comment } },
      { new: true }
    ).populate("comments.author", ["username"]);

    return updatedPost.comments[updatedPost.comments.length - 1];
  }

  async getAllComments(postId) {
    const post = await Post.findById(postId)
      .populate("comments.author", ["username"])
      .select("comments");

    if (!post) {
      throw new Error("Post not found");
    }

    return post.comments;
  }

  async deleteComment(postId, commentId, userId) {
    const post = await Post.findById(postId);

    if (!post) {
      throw new Error("Post not found");
    }

    // Find the comment
    const comment = post.comments.id(commentId);

    if (!comment) {
      throw new Error("Comment not found");
    }

    // Check if user is the comment author
    if (comment.author.toString() !== userId.toString()) {
      throw new Error(
        "Unauthorized - only the comment author can delete this comment"
      );
    }

    return await Post.findByIdAndUpdate(
      postId,
      { $pull: { comments: { _id: commentId } } },
      { new: true }
    ).populate("comments.author", ["username"]);
  }

  async searchPosts(query) {
    return await Post.find(
      { $text: { $search: query } },
      { score: { $meta: "textScore" } }
    )
      .sort({ score: { $meta: "textScore" } })
      .populate("author", ["username", "profilePicture", "bio"]);
  }

  async getUserPosts(userId, limit) {
    return await Post.find({ author: userId })
      .limit(limit)
      .sort({ createdAt: -1 })
      .populate("author", ["username", "profilePicture", "bio"])
      .populate("comments.author", ["username"]);
  }

  async updatePostShare(postId, userId) {
    return await Post.findByIdAndUpdate(
      postId,
      {
        $push: {
          shares: {
            user: userId, // Make sure this matches
            sharedAt: new Date(),
          },
        },
      },
      { new: true, runValidators: true }
    );
  }

  async populatePostAuthor(post, fields = "username profilePicture") {
    try {
      return await post.populate("author", fields);
    } catch (error) {
      console.error("Error populating post author:", error);
      throw new Error("Database error while populating post author");
    }
  }

  // Most-used tags across all posts, for the feed's tag list.
  async getTopTags(limit = 10) {
    return await Post.aggregate([
      { $unwind: "$tags" },
      { $group: { _id: { $toLower: "$tags" }, count: { $sum: 1 } } },
      { $sort: { count: -1, _id: 1 } },
      { $limit: limit },
    ]);
  }
}

module.exports = new PostRepository();
