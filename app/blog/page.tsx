"use client";

import { useEffect, useState } from "react";

interface Blog {
  id: number;
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  coverImage: string;
  coverAlt: string | null;
  createdAt: string;
}

interface BlogResponse {
  ok: boolean;
  posts: Blog[];
  total: number;
  hasMore: boolean;
}

const API_URL = process.env.NEXT_PUBLIC_BLOG_URL;

const TAKE = 6;

export default function BlogPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [categories, setCategories] = useState<string[]>(["All"]);

  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");

  const [skip, setSkip] = useState(0);
  const [hasMore, setHasMore] = useState(false);

  // Fetch Blogs
  const fetchBlogs = async (
    reset = false,
    category = activeCategory
  ) => {
    try {
      reset ? setLoading(true) : setLoadingMore(true);
      setError("");

      const currentSkip = reset ? 0 : skip;

      const params = new URLSearchParams({
        skip: String(currentSkip),
        take: String(TAKE),
        category,
      });

      const response = await fetch(
        `${API_URL}/api/public/blog?${params.toString()}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch blog articles.");
      }

      const result: BlogResponse = await response.json();

      if (!result.ok) {
        throw new Error("Unable to load articles.");
      }

      setBlogs((prev) =>
        reset ? result.posts : [...prev, ...result.posts]
      );

      setSkip(currentSkip + result.posts.length);
      setHasMore(result.hasMore);

      // Dynamic categories
      if (reset && category === "All") {
        const uniqueCategories = [
          ...new Set(
            result.posts
              .map((blog) => blog.category)
              .filter(Boolean)
          ),
        ];

        setCategories(["All", ...uniqueCategories]);
      }
    } catch (err) {
      console.error("Blog API Error:", err);
      setError("Unable to load articles. Please try again later.");
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  // Initial Fetch
  useEffect(() => {
    fetchBlogs(true, "All");
  }, []);

  // Category Change
  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setSkip(0);
    fetchBlogs(true, category);
  };

  // Load More
  const handleLoadMore = () => {
    fetchBlogs(false);
  };

  // Search Filtering
  const filteredBlogs = blogs.filter((blog) => {
    const keyword = search.toLowerCase();

    return (
      blog.title.toLowerCase().includes(keyword) ||
      blog.excerpt.toLowerCase().includes(keyword)
    );
  });

  return (
    <main>
      {/* Header */}
      <header className="site-header">
        <nav className="navbar container">
          <a className="brand" href="/">
            LexBridge Evaluations
          </a>

          <div className="nav-links">
            <a href="/">Home</a>
            <a href="/services">Services</a>
            <a href="/pricing">Pricing</a>
            <a href="/practice-areas">Practice Areas</a>
            <a href="/attorneys">For Attorneys</a>
            <a href="/about">About</a>
            <a href="/blog">Blog</a>
            <a href="/contact">Contact</a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="blog-hero">
        <div className="container">
          <p className="eyebrow">LEXBRIDGE KNOWLEDGE CENTER</p>

          <h1>
            Insights that help you
            <br />
            <span>move forward.</span>
          </h1>

          <p>
            Explore immigration insights, professional evaluations,
            documentation guidance, and resources designed to help
            individuals and attorneys navigate complex immigration
            matters.
          </p>

          <a href="#articles" className="button-primary">
            Explore Articles
          </a>
        </div>
      </section>

      {/* Blog Content */}
      <section className="section-padding" id="articles">
        <div className="container">
          <div className="blog-heading">
            <div>
              <p className="eyebrow">OUR LATEST ARTICLES</p>

              <h2>Knowledge & Perspectives</h2>

              <p>
                Practical insights and informative resources from
                the LexBridge Evaluations team.
              </p>
            </div>
          </div>

          {/* Search */}
          <div className="blog-search">
            <input
              type="search"
              placeholder="Search articles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search articles"
            />
          </div>

          {/* Categories */}
          <div className="blog-categories">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                className={
                  activeCategory === category ? "active" : ""
                }
              >
                {category}
              </button>
            ))}
          </div>

          {/* Blog Grid */}
          {loading ? (
            <div className="blog-empty">
              <h3>Loading articles...</h3>
              <p>Please wait while we fetch the latest articles.</p>
            </div>
          ) : error ? (
            <div className="blog-empty">
              <h3>Something went wrong</h3>
              <p>{error}</p>
              <button onClick={() => fetchBlogs(true)}>
                Try Again
              </button>
            </div>
          ) : (
            <>
              <div className="blog-grid">
                {filteredBlogs.map((blog) => (
                  <article className="blog-card" key={blog.id}>
                    <div className="blog-image">
                      <img
                        src={blog.coverImage}
                        alt={blog.coverAlt || blog.title}
                      />

                      <span className="blog-category">
                        {blog.category}
                      </span>
                    </div>

                    <div className="blog-content">
                      <div className="blog-meta">
                        <span>
                          {new Date(blog.createdAt).toLocaleDateString(
                            "en-US",
                            {
                              month: "long",
                              day: "numeric",
                              year: "numeric",
                            }
                          )}
                        </span>
                      </div>

                      <h3>{blog.title}</h3>

                      <p>{blog.excerpt}</p>

                      <a
                        href={`/blog/${blog.slug}`}
                        className="blog-read-more"
                      >
                        Read Article <span>→</span>
                      </a>
                    </div>
                  </article>
                ))}
              </div>

              {filteredBlogs.length === 0 && (
                <div className="blog-empty">
                  <h3>No articles found</h3>
                  <p>
                    Try searching with another keyword or selecting
                    a different category.
                  </p>
                </div>
              )}

              {/* Load More */}
              {hasMore && !search && (
                <div className="blog-load-more">
                  <button
                    onClick={handleLoadMore}
                    disabled={loadingMore}
                    className="button-primary"
                  >
                    {loadingMore ? "Loading..." : "Load More Articles"}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="blog-cta">
        <div className="container">
          <p className="eyebrow">NEED PROFESSIONAL SUPPORT?</p>

          <h2>
            Let's discuss your immigration documentation needs.
          </h2>

          <p>
            Our team provides professional evaluation and
            documentation support for individuals and immigration
            attorneys.
          </p>

          <a href="/contact" className="button-primary">
            Contact Our Team
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container">
          © {new Date().getFullYear()} LexBridge Evaluations.
          All rights reserved.
        </div>
      </footer>
    </main>
  );
}
