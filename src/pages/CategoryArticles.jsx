import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const CategoryArticles = () => {
  const { category } = useParams();

  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!category) return;

    const decodedCategory = decodeURIComponent(category);

    fetch(
      `https://knowledge-sharing-server.vercel.app/articles/category/${encodeURIComponent(
        decodedCategory
      )}`
    )
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to load category articles");
        }

        return res.json();
      })
      .then((data) => {
        setArticles(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }, [category]);

  const decodedCategory = decodeURIComponent(category || "");

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-gray-500">
            Category
          </p>

          <h1 className="text-3xl md:text-4xl font-bold mt-2">
            {decodedCategory} Articles
          </h1>

          <p className="text-gray-600 mt-2">
            Explore articles shared by our community.
          </p>
        </div>

        {/* Articles */}
        {articles.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm p-10 text-center">
            <h2 className="text-2xl font-semibold">
              No articles found
            </h2>

            <p className="text-gray-500 mt-2">
              There are no articles available in this category yet.
            </p>

            <Link
              to="/"
              className="inline-block mt-6 bg-black text-white px-6 py-3 rounded-lg font-semibold"
            >
              Back to Home
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
              <article
                key={article._id}
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition"
              >
                {/* Image */}
                <div className="h-52 overflow-hidden">
                  <img
                    src={article.thumbnail}
                    alt={article.title}
                    className="w-full h-full object-cover hover:scale-105 transition duration-300"
                  />
                </div>

                <div className="p-5">

                  {/* Category */}
                  <span className="inline-block text-sm bg-gray-100 px-3 py-1 rounded-full">
                    {article.category}
                  </span>

                  {/* Title */}
                  <h2 className="text-xl font-bold mt-3 line-clamp-2">
                    {article.title}
                  </h2>

                  {/* Author */}
                  <div className="flex items-center gap-3 mt-5">
                    <img
                      src={
                        article.author_photo ||
                        "https://i.ibb.co/2M7rtLk/user.png"
                      }
                      alt={article.author_name}
                      className="w-10 h-10 rounded-full object-cover"
                    />

                    <div>
                      <p className="font-medium">
                        {article.author_name}
                      </p>

                      <p className="text-sm text-gray-500">
                        {article.date}
                      </p>
                    </div>
                  </div>

                  {/* Read More */}
                  <Link
                    to={`/articles/${article._id}`}
                    className="block text-center mt-5 border border-black py-2.5 rounded-lg font-semibold hover:bg-black hover:text-white transition"
                  >
                    Read More
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default CategoryArticles;