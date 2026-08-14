import { useContext, useState } from "react";
import { AuthContext } from "../providers/AuthProvider";
import { toast } from "react-toastify";

const PostArticle = () => {
  const { user } = useContext(AuthContext);

  const [loading, setLoading] = useState(false);

  const handlePostArticle = async (e) => {
    e.preventDefault();

    const form = e.target;

    const title = form.title.value.trim();
    const content = form.content.value.trim();
    const category = form.category.value;
    const tags = form.tags.value
      .split(",")
      .map((tag) => tag.trim())
      .filter((tag) => tag);
    const thumbnail = form.thumbnail.value.trim();
    const date = form.date.value;

    const article = {
      title,
      content,
      category,
      tags,
      thumbnail,
      date,

      author_email: user?.email,
      author_name: user?.displayName || "Anonymous",
      author_photo: user?.photoURL || "",

      createdAt: new Date(),
    };

    try {
      setLoading(true);

      const response = await fetch(
        "https://knowledge-sharing-server.vercel.app/articles",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(article),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to post article"
        );
      }

      toast.success("Article posted successfully!");

      form.reset();
    } catch (error) {
      console.error(error);

      toast.error(
        error.message || "Failed to post article."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-gray-50 py-12 px-4">

      <div className="max-w-4xl mx-auto">

        <div className="text-center mb-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-gray-500">
            Share Your Knowledge
          </p>

          <h1 className="text-3xl md:text-4xl font-bold mt-2">
            Post a New Article
          </h1>

          <p className="text-gray-600 mt-3">
            Share your ideas, experience, and knowledge
            with the community.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 md:p-8">

          <form
            onSubmit={handlePostArticle}
            className="space-y-5"
          >

            {/* Title */}
            <div>
              <label className="block font-semibold mb-2">
                Article Title
              </label>

              <input
                type="text"
                name="title"
                placeholder="Enter article title"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-black"
                required
              />
            </div>

            {/* Content */}
            <div>
              <label className="block font-semibold mb-2">
                Content
              </label>

              <textarea
                name="content"
                rows="10"
                placeholder="Write your article..."
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-black resize-y"
                required
              ></textarea>
            </div>

            {/* Category */}
            <div>
              <label className="block font-semibold mb-2">
                Category
              </label>

              <select
                name="category"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-white outline-none focus:border-black"
                required
              >
                <option value="">
                  Select a category
                </option>

                <option value="Technology">
                  Technology
                </option>

                <option value="Science">
                  Science
                </option>

                <option value="Programming">
                  Programming
                </option>

                <option value="Education">
                  Education
                </option>

                <option value="Arts">
                  Arts
                </option>

                <option value="Career">
                  Career
                </option>

                <option value="Lifestyle">
                  Lifestyle
                </option>
              </select>
            </div>

            {/* Tags */}
            <div>
              <label className="block font-semibold mb-2">
                Tags
              </label>

              <input
                type="text"
                name="tags"
                placeholder="React, JavaScript, Web Development"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-black"
              />

              <p className="text-sm text-gray-500 mt-1">
                Separate tags with commas.
              </p>
            </div>

            {/* Thumbnail */}
            <div>
              <label className="block font-semibold mb-2">
                Thumbnail Image URL
              </label>

              <input
                type="url"
                name="thumbnail"
                placeholder="https://example.com/image.jpg"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-black"
                required
              />
            </div>

            {/* Date */}
            <div>
              <label className="block font-semibold mb-2">
                Publication Date
              </label>

              <input
                type="date"
                name="date"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-black"
                required
              />
            </div>

            {/* Logged in user */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">

              <p className="font-semibold mb-2">
                Author Information
              </p>

              <p className="text-sm text-gray-600">
                Name:{" "}
                <span className="font-medium text-gray-900">
                  {user?.displayName || "Anonymous"}
                </span>
              </p>

              <p className="text-sm text-gray-600 mt-1">
                Email:{" "}
                <span className="font-medium text-gray-900">
                  {user?.email}
                </span>
              </p>

            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition disabled:opacity-50"
            >
              {loading
                ? "Publishing Article..."
                : "Publish Article"}
            </button>

          </form>

        </div>

      </div>

    </section>
  );
};

export default PostArticle;