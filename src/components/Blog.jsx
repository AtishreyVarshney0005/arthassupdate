import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Mail,
  Search,
  Sparkles,
} from "lucide-react";
import { blogCategories, blogPosts } from "../data/blogPosts";
import { site } from "../data/content";

const pageSize = 6;

function formatDate(date) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00`));
}

function PostMeta({ post }) {
  return (
    <div className="blog-post-meta">
      <span><CalendarDays size={14} aria-hidden="true" /> <time dateTime={post.date}>{formatDate(post.date)}</time></span>
      <span><Clock3 size={14} aria-hidden="true" /> {post.readTime}</span>
    </div>
  );
}

export function BlogCard({ post, featured = false }) {
  return (
    <article className={`blog-card${featured ? " blog-card-featured" : ""}`}>
      <a className="blog-card-image" href={`/blog/${post.slug}/`} aria-label={`Read ${post.title}`}>
        <img src={post.image} alt={post.imageAlt} loading="lazy" />
        <span className="blog-card-category">{post.category}</span>
        <span className="blog-card-image-arrow" aria-hidden="true"><ArrowUpRight size={19} /></span>
      </a>
      <div className="blog-card-body">
        <PostMeta post={post} />
        <h3><a href={`/blog/${post.slug}/`}>{post.title}</a></h3>
        <p>{post.excerpt}</p>
        <a className="blog-read-link" href={`/blog/${post.slug}/`}>
          Read article <ArrowRight size={16} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

function BlogHero() {
  return (
    <section className="blog-hero">
      <div className="blog-hero-glow" aria-hidden="true" />
      <div className="container blog-hero-inner">
        <div className="blog-hero-copy">
          <span className="blog-eyebrow"><Sparkles size={14} aria-hidden="true" /> The ARTHASS journal</span>
          <h1>Insights That<br /><span>Inspire Growth</span></h1>
          <p>Fresh thinking on digital, design, and the ideas that help ambitious businesses move forward.</p>
          <a className="blog-hero-link" href="#latest-insights">Explore the journal <ArrowRight size={17} aria-hidden="true" /></a>
        </div>
        <div className="blog-hero-art" aria-label="Ideas, strategy, and digital growth">
          <div className="blog-art-orbit blog-art-orbit-one" />
          <div className="blog-art-orbit blog-art-orbit-two" />
          <div className="blog-art-center">
            <img src="/logo.jpeg" alt="ARTHASS" />
            <span>IDEAS IN MOTION</span>
          </div>
          <div className="blog-art-note blog-art-note-top"><span>01</span> Think clearly</div>
          <div className="blog-art-note blog-art-note-bottom"><span>02</span> Grow intentionally</div>
          <span className="blog-art-spark blog-art-spark-one">✳</span>
          <span className="blog-art-spark blog-art-spark-two">✳</span>
        </div>
      </div>
      <div className="blog-hero-bottom" aria-hidden="true"><span>Strategy</span><i /><span>Creativity</span><i /><span>Digital growth</span></div>
    </section>
  );
}

function Newsletter() {
  const [email, setEmail] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const subject = encodeURIComponent("Newsletter subscription request");
    const body = encodeURIComponent(`Please add ${email} to the ARTHASS newsletter.`);
    window.location.href = `mailto:${site.contact.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section className="blog-newsletter">
      <div className="container blog-newsletter-inner">
        <div className="blog-newsletter-icon"><Mail size={22} aria-hidden="true" /></div>
        <div className="blog-newsletter-copy">
          <span className="blog-eyebrow">A little inspiration, occasionally</span>
          <h2>Good ideas belong in your inbox.</h2>
          <p>Get thoughtful reads on digital growth, creativity, and what’s next.</p>
        </div>
        <form className="blog-newsletter-form" onSubmit={handleSubmit}>
          <label className="visually-hidden" htmlFor="newsletter-email">Your email address</label>
          <input
            id="newsletter-email"
            type="email"
            autoComplete="email"
            placeholder="Your email address"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
          <button type="submit">Subscribe <ArrowRight size={16} aria-hidden="true" /></button>
          <span className="blog-newsletter-note">Your email app will open to send your request.</span>
        </form>
      </div>
    </section>
  );
}

export function BlogPage() {
  const [category, setCategory] = useState("All insights");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const featuredPost = blogPosts.find((post) => post.featured) || blogPosts[0];
  const posts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const showFeaturedInResults = category !== "All insights" || normalizedQuery.length > 0;
    return blogPosts.filter((post) => {
      if (post.slug === featuredPost.slug && !showFeaturedInResults) return false;
      const matchesCategory = category === "All insights" || post.category === category;
      const matchesQuery = !normalizedQuery || [post.title, post.excerpt, post.category]
        .some((value) => value.toLowerCase().includes(normalizedQuery));
      return matchesCategory && matchesQuery;
    });
  }, [category, featuredPost.slug, query]);
  const pageCount = Math.max(1, Math.ceil(posts.length / pageSize));
  const visiblePosts = posts.slice((page - 1) * pageSize, page * pageSize);

  useEffect(() => {
    document.title = "The ARTHASS Journal | Insights That Inspire Growth";
  }, []);

  function updateCategory(value) {
    setCategory(value);
    setPage(1);
  }

  function updateQuery(value) {
    setQuery(value);
    setPage(1);
  }

  return (
    <>
      <BlogHero />
      <section className="blog-featured-section">
        <div className="container">
          <div className="blog-section-heading">
            <div>
              <span className="blog-eyebrow">A good place to begin</span>
              <h2>Featured insight</h2>
            </div>
            <span className="blog-section-index">01 / EDITOR’S PICK</span>
          </div>
          <BlogCard post={featuredPost} featured />
        </div>
      </section>

      <section className="blog-list-section" id="latest-insights">
        <div className="container">
          <div className="blog-section-heading blog-list-heading">
            <div>
              <span className="blog-eyebrow">Ideas for what’s next</span>
              <h2>Explore the journal</h2>
            </div>
            <p>Practical perspectives for building a more thoughtful, effective digital presence.</p>
          </div>
          <div className="blog-controls">
            <div className="blog-filters" aria-label="Filter articles by category">
              {["All insights", ...blogCategories].map((item) => (
                <button
                  type="button"
                  className={category === item ? "is-active" : ""}
                  aria-pressed={category === item}
                  key={item}
                  onClick={() => updateCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>
            <label className="blog-search">
              <Search size={17} aria-hidden="true" />
              <span className="visually-hidden">Search articles</span>
              <input
                type="search"
                placeholder="Search insights"
                value={query}
                onChange={(event) => updateQuery(event.target.value)}
              />
              {query && (
                <button type="button" className="blog-search-clear" onClick={() => updateQuery("")} aria-label="Clear search">
                  ×
                </button>
              )}
            </label>
          </div>
          <div className="blog-results-line" aria-live="polite">
            {posts.length} {posts.length === 1 ? "insight" : "insights"}{query ? ` matching “${query}”` : ""}
          </div>
          {visiblePosts.length ? (
            <div className="blog-grid">
              {visiblePosts.map((post) => <BlogCard post={post} key={post.slug} />)}
            </div>
          ) : (
            <div className="blog-empty">
              <Search size={25} aria-hidden="true" />
              <h3>No matching insights just yet</h3>
              <p>Try a different search or choose another topic.</p>
              <button type="button" onClick={() => { updateQuery(""); updateCategory("All insights"); }}>
                Clear filters <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          )}
          {posts.length > pageSize && (
            <nav className="blog-pagination" aria-label="Blog pages">
              <button type="button" onClick={() => setPage((current) => Math.max(1, current - 1))} disabled={page === 1} aria-label="Previous page">
                <ChevronLeft size={17} />
              </button>
              {Array.from({ length: pageCount }, (_, index) => index + 1).map((pageNumber) => (
                <button
                  type="button"
                  key={pageNumber}
                  className={page === pageNumber ? "is-current" : ""}
                  aria-current={page === pageNumber ? "page" : undefined}
                  aria-label={`Page ${pageNumber}`}
                  onClick={() => setPage(pageNumber)}
                >
                  {String(pageNumber).padStart(2, "0")}
                </button>
              ))}
              <button type="button" onClick={() => setPage((current) => Math.min(pageCount, current + 1))} disabled={page === pageCount} aria-label="Next page">
                <ChevronRight size={17} />
              </button>
            </nav>
          )}
        </div>
      </section>
      <Newsletter />
    </>
  );
}

export function BlogArticle({ slug }) {
  const post = blogPosts.find((item) => item.slug === slug);
  const relatedPosts = blogPosts.filter((item) => item.slug !== slug && item.category === post?.category).slice(0, 2);

  useEffect(() => {
    if (!post) return;
    document.title = `${post.title} | ARTHASS Journal`;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", post.excerpt);
  }, [post]);

  if (!post) {
    return (
      <div className="blog-not-found">
        <div className="container">
          <span className="blog-eyebrow">The page has moved on</span>
          <h1>We couldn’t find that insight.</h1>
          <p>Explore the latest ideas and practical guides in the ARTHASS journal.</p>
          <a className="blog-button" href="/blog.html"><ArrowLeft size={16} /> Back to the journal</a>
        </div>
      </div>
    );
  }

  return (
    <div className="blog-article-page">
      <div className="container">
        <a className="blog-back-link" href="/blog.html"><ArrowLeft size={16} aria-hidden="true" /> All insights</a>
        <header className="blog-article-header">
          <span className="blog-article-category">{post.category}</span>
          <h1>{post.title}</h1>
          <p>{post.excerpt}</p>
          <PostMeta post={post} />
        </header>
        <figure className="blog-article-cover">
          <img src={post.image} alt={post.imageAlt} fetchPriority="high" />
        </figure>
        <div className="blog-article-layout">
          <aside className="blog-article-aside">
            <span>IN THIS ARTICLE</span>
            <ol>
              {post.sections.map((section, index) => (
                <li key={section.heading}>
                  <a href={`#section-${index + 1}`}>{section.heading}</a>
                </li>
              ))}
            </ol>
            <a className="blog-aside-cta" href="/contact.html">Have a growth question? <ArrowUpRight size={15} aria-hidden="true" /></a>
          </aside>
          <article className="blog-article-content">
            <p className="blog-article-intro">{post.excerpt}</p>
            {post.sections.map((section, index) => (
              <section id={`section-${index + 1}`} key={section.heading}>
                <h2>{section.heading}</h2>
                <p>{section.text}</p>
              </section>
            ))}
            <div className="blog-article-signoff">
              <span>Ideas for what’s next</span>
              <p>Thoughtful strategy. Creative work. Digital growth.</p>
              <strong>ARTHASS</strong>
            </div>
          </article>
        </div>
        {relatedPosts.length > 0 && (
          <section className="blog-related">
            <div className="blog-section-heading">
              <div><span className="blog-eyebrow">Keep exploring</span><h2>More in {post.category}</h2></div>
              <a className="blog-related-link" href="/blog.html">All insights <ArrowRight size={15} /></a>
            </div>
            <div className="blog-grid blog-related-grid">
              {relatedPosts.map((item) => <BlogCard post={item} key={item.slug} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
