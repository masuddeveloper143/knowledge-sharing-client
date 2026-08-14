import { useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";

import { AuthContext } from "../providers/AuthProvider";

const MyArticles = () => {
  const { user } = useContext(AuthContext);

  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedArticle, setSelectedArticle] = useState(null);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // Load user's articles
  useEffect(() => {
    if (!user?.email) return;

    fetch(
      `https://knowledge-sharing-server.vercel.app/my-articles/${encodeURIComponent(
        user.email
      )}`
    )

      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to load your articles");
        }

        return res.json();
      })
      .then((data) => {
        setArticles(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        toast.error("Failed to load your articles");
        setLoading(false);
      });
  }, [user?.email]);

  // Delete article
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this article?"
    );

    if (!confirmed) return;

    try {
      setDeleteLoading(true);

      const response = await fetch(
        `https://knowledge-sharing-server.vercel.app/articles/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to delete article"
        );
      }


      setArticles((previousArticles) =>
        previousArticles.filter(
          (article) => article._id !== id
        )
      );

      toast.success("Article deleted successfully!");
    } catch (error) {
      console.error(error);

      toast.error(
        error.message || "Failed to delete article"
      );
    } finally {
      setDeleteLoading(false);
    }
  };

  // Update article
  const handleUpdate = async (e) => {
    e.preventDefault();

    const form = e.target;

    const title = form.title.value.trim();
    const content = form.content.value.trim();
    const category = form.category.value;
    const tagsInput = form.tags.value.trim();
    const thumbnail = form.thumbnail.value.trim();
    const date = form.date.value;

    const tags = tagsInput
      ? tagsInput
        .split(",")
        .map((tag) => tag.trim())
        .filter((tag) => tag !== "")
      : [];

    const updatedArticle = {
      title,
      content,
      category,
      tags,
      thumbnail,
      date,
    };

    try {
      setUpdateLoading(true);

      const response = await fetch(
        `https://knowledge-sharing-server.vercel.app/articles/${selectedArticle._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updatedArticle),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to update article"
        );
      }

      // Update UI immediately
      setArticles((previousArticles) =>
        previousArticles.map((article) =>
          article._id === selectedArticle._id
            ? {
              ...article,
              ...updatedArticle,
            }
            : article
        )
      );

      setSelectedArticle(null);

      toast.success("Article updated successfully!");
    } catch (error) {
      console.error(error);

      toast.error(
        error.message || "Failed to update article"
      );
    } finally {
      setUpdateLoading(false);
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

  return (
    <section className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold">
            My Articles
          </h1>

          <p className="text-gray-600 mt-2">
            Manage the articles you have published.
          </p>
        </div>

        {/* Empty */}
        {articles.length === 0 ? (
          <div className="bg-white rounded-2xl shadow p-10 text-center">
            <h2 className="text-2xl font-semibold">
              You haven't posted any articles yet.
            </h2>

            <p className="text-gray-500 mt-2">
              Share your knowledge by publishing your
              first article.
            </p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow overflow-x-auto">

            <table className="w-full min-w-[850px]">

              <thead className="bg-gray-100">
                <tr>
                  <th className="text-left px-5 py-4">
                    Article
                  </th>

                  <th className="text-left px-5 py-4">
                    Category
                  </th>

                  <th className="text-left px-5 py-4">
                    Date
                  </th>

                  <th className="text-center px-5 py-4">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>

                {articles.map((article) => (
                  <tr
                    key={article._id}
                    className="border-t hover:bg-gray-50"
                  >

                    {/* Article */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">

                        {article.thumbnail && (
                          <img
                            src={article.thumbnail}
                            alt={article.title}
                            className="w-16 h-12 rounded-lg object-cover"
                          />
                        )}

                        <div>
                          <p className="font-semibold max-w-sm">
                            {article.title}
                          </p>
                        </div>

                      </div>
                    </td>

                    {/* Category */}
                    <td className="px-5 py-4">
                      <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">
                        {article.category}
                      </span>
                    </td>

                    {/* Date */}
                    <td className="px-5 py-4 text-gray-600">
                      {article.date}
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-4">
                      <div className="flex justify-center gap-2">

                        <button
                          onClick={() =>
                            setSelectedArticle(article)
                          }
                          className="px-4 py-2 rounded-lg bg-black text-white text-sm font-medium hover:bg-gray-800"
                        >
                          Update
                        </button>

                        <button
                          onClick={() =>
                            handleDelete(article._id)
                          }
                          disabled={deleteLoading}
                          className="px-4 py-2 rounded-lg border border-red-500 text-red-500 text-sm font-medium hover:bg-red-50 disabled:opacity-50"
                        >
                          Delete
                        </button>

                      </div>
                    </td>

                  </tr>
                ))}

              </tbody>

            </table>
          </div>
        )}
      </div>

      {/* UPDATE MODAL */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">

          <div className="bg-white rounded-2xl shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">

            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b">
              <h2 className="text-2xl font-bold">
                Update Article
              </h2>

              <button
                onClick={() => setSelectedArticle(null)}
                className="text-2xl text-gray-500 hover:text-black"
              >
                ×
              </button>
            </div>

            {/* Form */}
            <form
              onSubmit={handleUpdate}
              className="p-6 space-y-5"
            >

              {/* Title */}
              <div>
                <label className="block font-semibold mb-2">
                  Article Title
                </label>

                <input
                  type="text"
                  name="title"
                  defaultValue={selectedArticle.title}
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
                  rows="8"
                  defaultValue={selectedArticle.content}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 resize-none outline-none focus:border-black"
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
                  defaultValue={selectedArticle.category}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-white outline-none"
                  required
                >
                  <option value="Technology">
                    Technology
                  </option>

                  <option value="Science">
                    Science
                  </option>

                  <option value="Arts">
                    Arts
                  </option>

                  <option value="Education">
                    Education
                  </option>

                  <option value="Programming">
                    Programming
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
                  defaultValue={
                    selectedArticle.tags?.join(", ") || ""
                  }
                  placeholder="React, JavaScript, Web Development"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-black"
                />
              </div>

              {/* Thumbnail */}
              <div>
                <label className="block font-semibold mb-2">
                  Thumbnail Image URL
                </label>

                <input
                  type="url"
                  name="thumbnail"
                  defaultValue={selectedArticle.thumbnail}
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
                  defaultValue={selectedArticle.date}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-black"
                  required
                />
              </div>

              {/* Buttons */}
              <div className="flex justify-end gap-3 pt-3">

                <button
                  type="button"
                  onClick={() =>
                    setSelectedArticle(null)
                  }
                  className="px-5 py-3 rounded-lg border border-gray-300 font-semibold"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={updateLoading}
                  className="px-5 py-3 rounded-lg bg-black text-white font-semibold disabled:opacity-50"
                >
                  {updateLoading
                    ? "Updating..."
                    : "Update Article"}
                </button>

              </div>

            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default MyArticles;