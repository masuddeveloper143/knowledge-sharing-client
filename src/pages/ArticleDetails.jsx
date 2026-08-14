import { useContext, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import { AuthContext } from "../providers/AuthProvider";

const ArticleDetails = () => {
  const { id } = useParams();

  const { user } = useContext(AuthContext);

  const navigate = useNavigate();

  const [article, setArticle] = useState(null);
  const [comments, setComments] = useState([]);

  const [loading, setLoading] = useState(true);
  const [commentLoading, setCommentLoading] = useState(false);
  const [likeLoading, setLikeLoading] = useState(false);

  // Load article
  useEffect(() => {
    fetch(`https://knowledge-sharing-server.vercel.app/articles/${id}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Article not found");
        }

        return res.json();
      })
      .then((data) => {
        setArticle(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }, [id]);

  // Load comments
  useEffect(() => {
    fetch(`https://knowledge-sharing-server.vercel.app/articles/${id}/comments`)
      .then((res) => res.json())
      .then((data) => {
        setComments(data);
      })
      .catch((error) => {
        console.error("Comments error:", error);
      });
  }, [id]);

  // Like / Unlike
  const handleLike = async () => {
    if (!user) {
      toast.info("Please login to like an article.");

      navigate("/login", {
        state: {
          from: {
            pathname: `/articles/${id}`,
          },
        },
      });

      return;
    }

    try {
      setLikeLoading(true);

      const response = await fetch(
        `https://knowledge-sharing-server.vercel.app/articles/${id}/like`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            user_id: user.uid,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to update like"
        );
      }

      setArticle((previousArticle) => ({
        ...previousArticle,
        likes: data.likes,
      }));

      toast.success(
        data.liked
          ? "Article liked!"
          : "Like removed."
      );
    } catch (error) {
      console.error(error);

      toast.error(
        error.message || "Something went wrong."
      );
    } finally {
      setLikeLoading(false);
    }
  };

  // Add comment
  const handleComment = async (e) => {
    e.preventDefault();

    if (!user) {
      toast.info("Please login to comment.");

      navigate("/login", {
        state: {
          from: {
            pathname: `/articles/${id}`,
          },
        },
      });

      return;
    }

    const comment = e.target.comment.value.trim();

    if (!comment) {
      toast.error("Please write a comment.");

      return;
    }

    const commentData = {
      user_id: user.uid,
      user_name: user.displayName || "Anonymous",
      user_photo: user.photoURL || "",
      comment,
    };

    try {
      setCommentLoading(true);

      const response = await fetch(
        `https://knowledge-sharing-server.vercel.app/articles/${id}/comments`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(commentData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to add comment"
        );
      }

      // Reload comments
      const commentsResponse = await fetch(
        `https://knowledge-sharing-server.vercel.app/articles/${id}/comments`
      );

      const commentsData = await commentsResponse.json();

      setComments(commentsData);

      e.target.reset();

      toast.success("Comment added successfully!");
    } catch (error) {
      console.error(error);

      toast.error(
        error.message || "Failed to add comment."
      );
    } finally {
      setCommentLoading(false);
    }
  };

  // Loading
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  // Article not found
  if (!article) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4">
        <h1 className="text-3xl font-bold">
          Article Not Found
        </h1>

        <Link
          to="/articles"
          className="mt-5 bg-black text-white px-6 py-3 rounded-lg"
        >
          Back to Articles
        </Link>
      </div>
    );
  }

  return (
    <section className="bg-gray-50 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto">

        {/* Article */}
        <article className="bg-white rounded-2xl shadow-lg overflow-hidden">

          {/* Thumbnail */}
          {article.thumbnail && (
            <img
              src={article.thumbnail}
              alt={article.title}
              className="w-full h-64 md:h-96 object-cover"
            />
          )}

          <div className="p-6 md:p-10">

            {/* Category */}
            <span className="inline-block bg-gray-100 px-4 py-2 rounded-full text-sm font-medium">
              {article.category}
            </span>

            {/* Title */}
            <h1 className="text-3xl md:text-5xl font-bold mt-5 leading-tight">
              {article.title}
            </h1>

            {/* Author */}
            <div className="flex items-center gap-3 mt-6">

              <img
                src={
                  article.author_photo ||
                  "https://i.ibb.co/2M7rtLk/user.png"
                }
                alt={article.author_name}
                className="w-12 h-12 rounded-full object-cover"
              />

              <div>
                <p className="font-semibold">
                  {article.author_name}
                </p>

                <p className="text-sm text-gray-500">
                  {article.date}
                </p>
              </div>

            </div>

            {/* Tags */}
            {article.tags?.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-6">
                {article.tags.map((tag, index) => (
                  <span
                    key={`${tag}-${index}`}
                    className="text-sm bg-gray-100 px-3 py-1 rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* Content */}
            <div className="mt-8">
              <p className="text-gray-700 leading-8 whitespace-pre-line">
                {article.content}
              </p>
            </div>

            {/* Like */}
            <div className="border-t mt-8 pt-6 flex items-center gap-4">

              <button
                onClick={handleLike}
                disabled={likeLoading}
                className="px-5 py-3 rounded-lg bg-black text-white font-semibold disabled:opacity-50"
              >
                {likeLoading
                  ? "Updating..."
                  : "👍 Like"}
              </button>

              <span className="font-medium">
                {article.likes || 0} Likes
              </span>

              <span className="text-gray-500">
                {comments.length} Comments
              </span>

            </div>

          </div>
        </article>

        {/* Comments */}
        <div className="bg-white rounded-2xl shadow-lg mt-8 p-6 md:p-8">

          <h2 className="text-2xl font-bold mb-6">
            Comments ({comments.length})
          </h2>

          {/* Comment Form */}
          {user ? (
            <form
              onSubmit={handleComment}
              className="mb-8"
            >
              <textarea
                name="comment"
                rows="4"
                placeholder="Share your thoughts..."
                className="w-full border border-gray-300 rounded-lg px-4 py-3 resize-none outline-none focus:border-black"
                required
              ></textarea>

              <button
                type="submit"
                disabled={commentLoading}
                className="mt-3 bg-black text-white px-6 py-3 rounded-lg font-semibold disabled:opacity-50"
              >
                {commentLoading
                  ? "Posting..."
                  : "Post Comment"}
              </button>
            </form>
          ) : (
            <div className="bg-gray-50 rounded-lg p-5 mb-8">
              <p className="text-gray-600">
                Please login to join the discussion.
              </p>

              <Link
                to="/login"
                state={{
                  from: {
                    pathname: `/articles/${id}`,
                  },
                }}
                className="inline-block mt-3 font-semibold underline"
              >
                Login to Comment
              </Link>
            </div>
          )}

          {/* Comments List */}
          {comments.length === 0 ? (
            <p className="text-gray-500">
              No comments yet. Be the first to comment.
            </p>
          ) : (
            <div className="space-y-5">

              {comments.map((item) => (
                <div
                  key={item._id}
                  className="border-b pb-5 last:border-b-0"
                >

                  <div className="flex gap-3">

                    <img
                      src={
                        item.user_photo ||
                        "https://i.ibb.co/2M7rtLk/user.png"
                      }
                      alt={item.user_name}
                      className="w-10 h-10 rounded-full object-cover"
                    />

                    <div className="flex-1">

                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold">
                          {item.user_name}
                        </h3>

                        {item.created_at && (
                          <span className="text-xs text-gray-400">
                            {new Date(
                              item.created_at
                            ).toLocaleDateString()}
                          </span>
                        )}
                      </div>

                      <p className="text-gray-600 mt-2">
                        {item.comment}
                      </p>

                    </div>

                  </div>

                </div>
              ))}

            </div>
          )}

        </div>
      </div>
    </section>
  );
};

export default ArticleDetails;