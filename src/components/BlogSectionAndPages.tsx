import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Search, X } from 'lucide-react';
import {
  BLOG_CATEGORIES,
  BLOG_POSTS,
  filterBlogPosts,
  getBlogPostBySlug,
  type BlogCategory,
  type BlogPost,
} from '../data/blog';

interface InsightsProps {
  onNavigate: (path: string, hash?: string) => void;
}

function ArticleCoverImage({ post }: { post: BlogPost }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex aspect-[4/3] w-full items-center justify-center bg-[#160D35] p-6 text-center text-white">
        <p className="font-display text-base font-semibold">{post.categoryLabel}</p>
      </div>
    );
  }

  return (
    <img
      src={post.coverImagePath}
      alt={post.coverImageAlt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
    />
  );
}

export function InsightsPreviewSection({ onNavigate }: InsightsProps) {
  const featuredPosts = BLOG_POSTS.slice(0, 3);

  return (
    <section
      id="insights"
      className="relative scroll-mt-20 overflow-hidden bg-white py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="body-pattern-dots scroll-parallax-layer pointer-events-none absolute -inset-8 opacity-40"
        style={{
          maskImage: 'radial-gradient(ellipse 80% 75% at 50% 50%, black 20%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 75% at 50% 50%, black 20%, transparent 100%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        {/* Editorial Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#6E46F4] uppercase">
            06 · Engineering Journal
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-[#16122B] sm:text-[40px] sm:leading-[1.12]">
            Our Latest Articles &amp; Engineering Notes
          </h2>
        </div>

        {/* Clean 3-Column Editorial Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          {featuredPosts.map((post) => (
            <article key={post.slug} className="group flex flex-col">
              <a
                href={`/blog/${post.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/blog/${post.slug}`);
                }}
                className="block overflow-hidden rounded-[22px] border border-[#E8E3F5] bg-[#160D35] shadow-[0_16px_38px_-16px_rgba(22,18,43,0.16)]"
              >
                <ArticleCoverImage post={post} />
              </a>

              <p className="mt-4 font-mono text-[11px] font-semibold tracking-wider text-[#6E46F4] uppercase">
                {post.categoryLabel} · {post.readTimeMinutes} min read
              </p>

              <h3 className="mt-2 font-display text-lg font-bold leading-snug tracking-tight text-[#16122B]">
                <a
                  href={`/blog/${post.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/blog/${post.slug}`);
                  }}
                  className="transition-colors hover:text-[#6E46F4]"
                >
                  {post.title}
                </a>
              </h3>

              <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#5B5572]">
                {post.excerpt}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/blog');
            }}
            className="btn-agency-outline inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#F7F5FC] px-6 py-2 text-xs font-semibold whitespace-nowrap shrink-0"
          >
            View All Insights ({BLOG_POSTS.length})
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export function BlogArchivePage({ onNavigate }: InsightsProps) {
  const [category, setCategory] = useState<BlogCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const visiblePosts = useMemo(
    () => filterBlogPosts(BLOG_POSTS, category, searchQuery),
    [category, searchQuery]
  );

  return (
    <div className="bg-[#F7F5FC] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#6E46F4] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Hindara Labs Agency
        </a>

        <div className="mt-6 max-w-3xl border-b border-[#E6E0F5] pb-8">
          <p className="text-xs font-semibold tracking-wider text-[#6E46F4] uppercase">
            Hindara Labs · Agency Journal &amp; Engineering Playbooks
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#16122B] sm:text-4xl">
            Insights on AI Agents, SaaS Platforms &amp; Digital Engineering
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#5B5572]">
            Practical architectures, storefront speed playbooks, and multi-agent AI guides
            documented directly by the Hindara Labs engineering team.
          </p>
        </div>

        {/* Category Filter + Search */}
        <div className="mt-8 flex flex-col gap-4 border-b border-[#E6E0F5] pb-6 md:flex-row md:items-center md:justify-between">
          <div
            role="group"
            aria-label="Filter articles by topic"
            className="flex flex-wrap items-center gap-2"
          >
            {BLOG_CATEGORIES.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategory(tab.id)}
                  aria-pressed={active}
                  className={`min-h-[38px] rounded-full px-4 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-[#6E46F4] text-white'
                      : 'border border-[#E2DCF3] bg-white text-[#5B5572] hover:border-[#8C6BF8] hover:text-[#16122B]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <label htmlFor="blog-search" className="sr-only">
              Search insights articles
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#7D7698]"
              aria-hidden="true"
            />
            <input
              id="blog-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search AI agents, RAG, Shopify..."
              className="min-h-[42px] w-full rounded-full border border-[#DFDAEE] bg-white pr-9 pl-10 text-sm text-[#16122B] placeholder:text-[#8E87A8] focus:border-[#6E46F4] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear article search"
                className="absolute top-1/2 right-3 -translate-y-1/2 rounded p-1 text-[#7D7698] hover:text-[#16122B]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {visiblePosts.length === 0 ? (
          <div className="mt-10 rounded-[22px] border border-[#E6E0F5] bg-white p-10 text-center">
            <h2 className="font-display text-lg font-semibold text-[#16122B]">
              No insights match &ldquo;{searchQuery}&rdquo;
            </h2>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setSearchQuery('');
              }}
              className="mt-4 inline-flex min-h-[40px] items-center rounded-full bg-[#6E46F4] px-5 py-2 text-xs font-semibold text-white"
            >
              Show All Articles
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {visiblePosts.map((post) => (
              <article
                key={post.slug}
                className="group flex flex-col justify-between overflow-hidden rounded-[22px] border border-[#E6E0F5] bg-white transition-all duration-200 hover:border-[#8C6BF8] hover:shadow-[0_18px_42px_-16px_rgba(110,70,244,0.22)]"
              >
                <div>
                  <a
                    href={`/blog/${post.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/blog/${post.slug}`);
                    }}
                    className="block overflow-hidden border-b border-[#ECE8F6] bg-[#160D35]"
                  >
                    <ArticleCoverImage post={post} />
                  </a>
                  <div className="p-6">
                    <p className="font-mono text-xs text-[#5B5572]">
                      <span className="font-semibold text-[#6E46F4]">{post.categoryLabel}</span>
                      <span aria-hidden="true" className="mx-2 text-[#C8C0E0]">
                        ·
                      </span>
                      <span>{post.readTimeMinutes} min read</span>
                      <span aria-hidden="true" className="mx-2 text-[#C8C0E0]">
                        ·
                      </span>
                      <span>{post.publishedLabel}</span>
                    </p>
                    <h2 className="mt-2.5 font-display text-xl font-bold tracking-tight text-[#16122B]">
                      <a
                        href={`/blog/${post.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/blog/${post.slug}`);
                        }}
                        className="hover:text-[#6E46F4]"
                      >
                        {post.title}
                      </a>
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#5B5572]">{post.excerpt}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[#ECE8F6] bg-[#FAF9FE] px-6 py-4">
                  <span className="text-xs font-medium text-[#5B5572]">{post.authorName}</span>
                  <a
                    href={`/blog/${post.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/blog/${post.slug}`);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6E46F4] hover:underline"
                  >
                    Read Full Guide
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function BlogPostReaderPage({
  slug,
  onNavigate,
}: InsightsProps & { slug: string }) {
  const post = getBlogPostBySlug(slug) ?? BLOG_POSTS[0];
  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <article className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <a
          href="/blog"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/blog');
          }}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#6E46F4] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All Hindara Labs Insights
        </a>

        <header className="mt-6 border-b border-[#ECE8F6] pb-8">
          <p className="font-mono text-xs text-[#5B5572]">
            <span className="font-semibold text-[#6E46F4] uppercase">{post.categoryLabel}</span>
            <span aria-hidden="true" className="mx-2 text-[#C8C0E0]">
              ·
            </span>
            <span>{post.readTimeMinutes} min read</span>
            <span aria-hidden="true" className="mx-2 text-[#C8C0E0]">
              ·
            </span>
            <time dateTime={post.updatedAt}>Updated {post.publishedLabel}</time>
          </p>

          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#16122B] sm:text-4xl">
            {post.title}
          </h1>

          <p className="mt-4 text-lg leading-relaxed text-[#5B5572]">{post.excerpt}</p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#5B5572]">
            <p>
              Written by{' '}
              <strong className="font-semibold text-[#16122B]">{post.authorName}</strong> ·{' '}
              {post.authorRole}
            </p>
            <a
              href={post.relatedServicePath}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(post.relatedServicePath);
              }}
              className="font-semibold text-[#6E46F4] hover:underline"
            >
              {post.relatedServiceLabel} →
            </a>
          </div>
        </header>

        {/* Cover Photograph */}
        <div className="mt-8 overflow-hidden rounded-[22px] border border-[#E6E0F5] bg-[#160D35]">
          <ArticleCoverImage post={post} />
        </div>

        {/* Key Takeaways Box */}
        <div className="mt-8 rounded-[22px] border border-[#E6E0F5] bg-[#F7F5FC] p-6 sm:p-7">
          <p className="font-mono text-xs font-semibold tracking-wider text-[#6E46F4] uppercase">
            Executive Takeaways
          </p>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#16122B]">
            {post.keyTakeaways.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#6E46F4]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Long-form Editorial Body */}
        <div className="mt-10 space-y-9">
          {post.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#16122B]">
                {section.heading}
              </h2>
              {section.paragraphs.map((para) => (
                <p key={para.slice(0, 40)} className="text-base leading-relaxed text-[#2F2A45]">
                  {para}
                </p>
              ))}
              {section.bullets && (
                <ul className="space-y-2.5 rounded-2xl border border-[#ECE8F6] bg-[#F7F5FC] p-5 text-sm leading-relaxed text-[#16122B]">
                  {section.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="font-mono font-bold text-[#6E46F4]">
                        —
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Agency CTA Strip */}
        <div className="cosmic-banner-bg mt-12 rounded-[24px] p-7 text-white sm:p-8">
          <p className="font-mono text-xs tracking-widest text-[#C4B5FD] uppercase">
            Partner With Hindara Labs
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold">
            Need this architecture shipped for your website, AI agent, or SaaS product?
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#D8D0F4]">
            Work directly with the Hindara Labs engineering team on custom AI agents, mobile apps,
            and scalable SaaS platforms.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="/#hire-me"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/', '#hire-me');
              }}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-semibold text-[#16122B] hover:bg-[#EFEBFD]"
            >
              Start a Project Brief
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="/services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/services');
              }}
              className="inline-flex min-h-[42px] items-center rounded-full border border-white/25 px-5 py-2.5 text-xs font-semibold text-white hover:border-white"
            >
              View Agency Services
            </a>
          </div>
        </div>

        {/* Related Reading */}
        <aside className="mt-12 border-t border-[#ECE8F6] pt-10">
          <h2 className="font-display text-xl font-bold text-[#16122B]">More Agency Insights</h2>
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {related.map((item) => (
              <a
                key={item.slug}
                href={`/blog/${item.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/blog/${item.slug}`);
                }}
                className="group rounded-[20px] border border-[#E6E0F5] bg-[#F7F5FC]/60 p-5 transition-colors hover:border-[#8C6BF8] hover:bg-white"
              >
                <p className="font-mono text-[11px] font-semibold text-[#6E46F4]">
                  {item.categoryLabel} · {item.readTimeMinutes} min read
                </p>
                <h3 className="mt-1.5 font-display text-base font-bold text-[#16122B] group-hover:text-[#6E46F4]">
                  {item.title}
                </h3>
              </a>
            ))}
          </div>
        </aside>
      </div>
    </article>
  );
}
