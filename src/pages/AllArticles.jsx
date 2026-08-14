import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const AllArticles = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://knowledge-sharing-server.vercel.app/articles")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to load articles");
        }

        return res.json();
      })
      .then((data) => {
        setArticles(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Articles loading error:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold">
            All Articles
          </h1>

          <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
            Explore ideas, experiences, and knowledge shared by
            our community.
          </p>
        </div>

        {/* Empty State */}
        {articles.length === 0 ? (
          <div className="text-center py-20">
            <h2 className="text-2xl font-semibold">
              No Articles Found
            </h2>

            <p className="text-gray-500 mt-2">
              Be the first person to share your knowledge.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {articles.map((article) => (
              <article
                key={article._id}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition duration-300"
              >

                {/* Thumbnail */}
                <div className="h-52 overflow-hidden">
                  <img
                    src={article.thumbnail}
                    alt={article.title}
                    className="w-full h-full object-cover hover:scale-105 transition duration-300"
                  />
                </div>

                {/* Content */}
                <div className="p-5">

                  {/* Category */}
                  <span className="inline-block text-sm font-medium bg-gray-100 px-3 py-1 rounded-full mb-3">
                    {article.category}
                  </span>

                  {/* Title */}
                  <h2 className="text-xl font-bold line-clamp-2">
                    {article.title}
                  </h2>

                  {/* Author */}
                  <div className="flex items-center gap-3 mt-4">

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
                  <Link className="block text-center mt-5 bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition" to={`/articles/${article._id}`}>
                    Read More
                  </Link>

                </div>
              </article>
            ))}

          </div>
        )}
      </div>
    </section>
  );
};

export default AllArticles;