import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Home = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [contributors, setContributors] = useState([]);

  // Featured Articles
  useEffect(() => {
    fetch("https://knowledge-sharing-server.vercel.app/featured-articles")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to load featured articles");
        }
        return res.json();
      })
      .then((data) => {
        setArticles(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Featured articles error:", error);
        setArticles([]);
        setLoading(false);
      });
  }, []);

  // Top Contributors
  useEffect(() => {
    fetch("https://knowledge-sharing-server.vercel.app/top-contributors")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to load contributors");
        }
        return res.json();
      })
      .then((data) => {
        setContributors(Array.isArray(data) ? data : []);
      })
      .catch((error) => {
        console.error("Contributors error:", error);
        setContributors([]);
      });
  }, []);

  // Categories list
  const categories = [
    "Technology",
    "Science",
    "Arts",
    "Education",
    "Programming",
    "Career",
    "Lifestyle",
  ];

  return (
    <main>
      {/* ================= HERO ================= */}
      <section className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 py-20 md:py-28">
          <div className="max-w-3xl">
            <p className="text-sm md:text-base font-semibold uppercase tracking-widest text-gray-300">
              Knowledge Sharing Platform
            </p>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight mt-4">
              Share Your Knowledge.
              <br />
              Inspire Others.
            </h1>

            <p className="text-gray-300 text-lg md:text-xl leading-8 mt-6 max-w-2xl">
              Discover ideas, share your experience, and learn from a community
              of curious students and creators.
            </p>

            <Link
              to="/articles"
              className="inline-block mt-8 bg-white text-black px-7 py-3 rounded-lg font-semibold hover:bg-gray-200 transition"
            >
              Explore Articles
            </Link>
          </div>
        </div>
      </section>

      {/* ================= FEATURED ARTICLES ================= */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-gray-500">
            Discover
          </p>

          <h2 className="text-3xl md:text-4xl font-bold mt-2">
            Featured Articles
          </h2>

          <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
            Explore some of the latest knowledge shared by our community.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center py-10">
            <span className="loading loading-spinner loading-lg"></span>
          </div>
        ) : articles.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-gray-500">No articles available yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.slice(0, 6).map((article) => (
              <article
                key={article._id}
                className="border border-gray-200 rounded-2xl overflow-hidden bg-white hover:shadow-xl transition duration-300"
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
                  <h3 className="text-xl font-bold mt-3 line-clamp-2">
                    {article.title}
                  </h3>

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
                      <p className="font-medium">{article.author_name}</p>

                      <p className="text-sm text-gray-500">{article.date}</p>
                    </div>
                  </div>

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
      </section>

      {/* ================= CATEGORIES ================= */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <p className="text-sm font-semibold uppercase tracking-widest text-gray-500">
              Explore
            </p>

            <h2 className="text-3xl md:text-4xl font-bold mt-2">
              Browse Categories
            </h2>

            <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
              Find articles based on the topics you are interested in.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories.map((category) => (
              <Link
                key={category}
                to={`/category/${encodeURIComponent(category)}`}
                className="bg-white border border-gray-200 rounded-xl p-6 text-center font-semibold hover:bg-black hover:text-white hover:-translate-y-1 transition duration-300"
              >
                {category}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TOP CONTRIBUTORS ================= */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-gray-500">
            Community
          </p>

          <h2 className="text-3xl md:text-4xl font-bold mt-2">
            Top Contributors
          </h2>

          <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
            Meet some of the people actively sharing their knowledge with the
            community.
          </p>
        </div>

        {contributors.length === 0 ? (
          <p className="text-center text-gray-500">
            Contributors will appear here as users publish articles.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {contributors.map((contributor) => (
              <div
                key={contributor._id}
                className="bg-white border border-gray-200 rounded-2xl p-6 flex items-center gap-4 hover:shadow-lg transition"
              >
                <img
                  src={
                    contributor.author_photo ||
                    "https://i.ibb.co/2M7rtLk/user.png"
                  }
                  alt={contributor.author_name}
                  className="w-16 h-16 rounded-full object-cover"
                />

                <div>
                  <h3 className="font-bold text-lg">
                    {contributor.author_name || "Anonymous"}
                  </h3>

                  <p className="text-gray-500">
                    {contributor.article_count}{" "}
                    {contributor.article_count === 1 ? "Article" : "Articles"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ================= WHY SHARE KNOWLEDGE ================= */}
      <section className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-widest text-gray-400">
              Our Purpose
            </p>

            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              Why Share Knowledge?
            </h2>

            <p className="text-gray-300 leading-8 mt-5">
              Knowledge becomes more valuable when it is shared. Our platform
              gives students and learners a place to exchange ideas,
              experiences, and useful insights with one another.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            <div className="border border-gray-700 rounded-2xl p-6">
              <div className="text-3xl mb-4">💡</div>
              <h3 className="text-xl font-bold">Share Ideas</h3>
              <p className="text-gray-400 mt-3 leading-7">
                Turn your experiences and ideas into useful knowledge that
                others can learn from.
              </p>
            </div>

            <div className="border border-gray-700 rounded-2xl p-6">
              <div className="text-3xl mb-4">📚</div>
              <h3 className="text-xl font-bold">Learn Together</h3>
              <p className="text-gray-400 mt-3 leading-7">
                Discover new perspectives and learn from the experiences of
                other members.
              </p>
            </div>

            <div className="border border-gray-700 rounded-2xl p-6">
              <div className="text-3xl mb-4">🤝</div>
              <h3 className="text-xl font-bold">Build Community</h3>
              <p className="text-gray-400 mt-3 leading-7">
                Connect with learners and create a community where everyone can
                contribute.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;