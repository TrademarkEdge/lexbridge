import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

interface Blog {
  id: number;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string;
  coverImage: string;
  coverAlt: string | null;
  createdAt: string;
}

const API_URL = process.env.NEXT_PUBLIC_BLOG_URL;

async function getBlog(slug: string): Promise<Blog | null> {
  try {
    const response = await fetch(
      `${API_URL}/api/public/blog/${encodeURIComponent(slug)}`,
      {
        cache: "no-store",
      }
    );

    if (response.status === 404) {
      return null;
    }

    if (!response.ok) {
      throw new Error("Failed to fetch blog");
    }

    const result = await response.json();

    if (!result.ok || !result.post) {
      return null;
    }

    return result.post;
  } catch (error) {
    console.error("Blog Detail API Error:", error);
    throw error;
  }
}


async function getRelatedBlogs(
  category: string,
  currentSlug: string
): Promise<Blog[]> {
  try {
    const params = new URLSearchParams({
      skip: "0",
      take: "24",
      category,
    });

    const response = await fetch(
      `${API_URL}/api/public/blog?${params.toString()}`,
      {
        cache: "no-store",
      }
    );

    if (!response.ok) return [];

    const result = await response.json();

    const posts: Blog[] = result.posts || [];

    return posts
      .filter((item) => item.slug !== currentSlug)
      .slice(0, 3);
  } catch (error) {
    console.error("Related Blogs Error:", error);
    return [];
  }
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;

  const blog = await getBlog(slug);

  if (!blog) {
    return {
      title: "Article Not Found | LexBridge Evaluations",
    };
  }

  return {
    title: `${blog.title} | LexBridge Evaluations`,
    description: blog.excerpt,
    openGraph: {
      title: blog.title,
      description: blog.excerpt,
      images: blog.coverImage ? [blog.coverImage] : [],
      type: "article",
    },
  };
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;

  const blog = await getBlog(slug);

  if (!blog) {
    notFound();
  }

  const relatedBlogs = await getRelatedBlogs(
    blog.category,
    blog.slug
  );

  return (
    <main>
      {/* Header */}
      <header className="site-header">
        <nav className="navbar container">
          <Link className="brand" href="/">
            LexBridge Evaluations
          </Link>

          <div className="nav-links">
            <Link href="/">Home</Link>
            <Link href="/services">Services</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/practice-areas">Practice Areas</Link>
            <Link href="/attorneys">For Attorneys</Link>
            <Link href="/about">About</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </nav>
      </header>

      {/* Article Hero */}
      <section className="article-hero">
        <div className="container">
          <Link href="/blog" className="article-back">
            ← Back to Insights
          </Link>

          <p className="eyebrow">{blog.category}</p>

          <h1>{blog.title}</h1>

          <p className="article-description">
            {blog.excerpt}
          </p>

          <div className="article-meta">
            <span>{formatDate(blog.createdAt)}</span>
          </div>
        </div>
      </section>

      {/* Article Image */}
      <section className="article-image-section">
        <div className="container">
          <Image
            src={blog.coverImage}
            alt={blog.coverAlt || blog.title}
            width={1200}
            height={600}
            unoptimized
            priority
            className="article-cover"
          />
        </div>
      </section>

      {/* Article Content */}
      <section className="article-section">
        <div className="container article-layout">

          <article className="article-content">
  <ReactMarkdown
    remarkPlugins={[remarkGfm]}
    components={{
      h2: ({ children }) => <h2>{children}</h2>,
      h3: ({ children }) => <h3>{children}</h3>,
      p: ({ children }) => <p>{children}</p>,
      ul: ({ children }) => <ul>{children}</ul>,
      ol: ({ children }) => <ol>{children}</ol>,
      li: ({ children }) => <li>{children}</li>,
      strong: ({ children }) => <strong>{children}</strong>,
      a: ({ href, children }) => (
        <a href={href} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      ),
    }}
  >
    {blog.content}
  </ReactMarkdown>

  {/* Disclaimer */}
  <div className="article-disclaimer">
    <strong>Disclaimer:</strong>
    <p>
      This article is provided for general informational
      purposes only and does not constitute legal advice.
      Immigration laws and individual circumstances vary.
      Consult a qualified US immigration attorney for
      advice regarding your specific situation.
    </p>
  </div>
</article>

          {/* Sidebar */}
          <aside className="article-sidebar">
            <div className="sidebar-card">
              <p className="eyebrow">NEED ASSISTANCE?</p>

              <h3>
                Looking for professional documentation support?
              </h3>

              <p>
                Learn more about our immigration evaluation
                and documentation services.
              </p>

              <Link href="/contact" className="button-primary">
                Contact Our Team
              </Link>
            </div>
          </aside>

        </div>
      </section>

      {/* Related Articles */}
      {relatedBlogs.length > 0 && (
        <section className="related-section">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">CONTINUE READING</p>
              <h2>Related Articles</h2>
            </div>

            <div className="related-grid">
              {relatedBlogs.map((item) => (
                <article
                  className="related-card"
                  key={item.slug}
                >
                  <Link href={`/blog/${item.slug}`}>
                    <Image
                      src={item.coverImage}
                      alt={item.coverAlt || item.title}
                      width={500}
                      height={300}
                      unoptimized
                    />

                    <div className="related-content">
                      <span>{item.category}</span>

                      <h3>{item.title}</h3>

                      <p>{item.excerpt}</p>

                      <strong>Read Article →</strong>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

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
