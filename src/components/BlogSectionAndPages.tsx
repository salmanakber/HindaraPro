import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Search, X } from 'lucide-react';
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
      <div className="flex aspect-[4/3] w-full items-center justify-center bg-[#141418] p-6 text-center text-white">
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
      className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
    />
  );
}

export function InsightsPreviewSection({ onNavigate }: InsightsProps) {
  const featured = BLOG_POSTS[0];
  const secondary = BLOG_POSTS.slice(1, 4);

  return (
    <section
      id="insights"
      className="scroll-mt-20 border-b border-[#e6e2da] bg-[#faf9f6] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-widest text-[#524e4a] uppercase">
              Agency Journal &amp; Engineering Insights
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111015] sm:text-4xl">
              Engineering playbooks written by the architects shipping the work.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#524e4a]">
              Deep-dive field notes on headless Shopify Plus storefronts, sub-second React &amp;
              Next.js architecture, lightweight AI store widgets, and clean multi-tenant software.
            </p>
          </div>

          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/blog');
            }}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#d6d0c4] bg-white px-4 py-2 text-xs font-semibold text-[#111015] whitespace-nowrap shrink-0 transition-colors hover:border-[#111015]"
          >
            View All Articles ({BLOG_POSTS.length})
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Featured + Editorial Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Lead Editorial Feature */}
          <article className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#e0dbd0] bg-white transition-all duration-200 hover:border-[#b9b2a5] hover:shadow-md lg:col-span-6">
            <div>
              <a
                href={`/blog/${featured.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/blog/${featured.slug}`);
                }}
                className="block overflow-hidden border-b border-[#e6e2da] bg-[#141418]"
              >
                <ArticleCoverImage post={featured} />
              </a>

              <div className="p-6 sm:p-7">
                <p className="font-mono text-xs text-[#524e4a]">
                  <span className="font-semibold text-[#5b21b6]">{featured.categoryLabel}</span>
                  <span aria-hidden="true" className="mx-2 text-[#cbc4b8]">
                    ·
                  </span>
                  <span>{featured.readTimeMinutes} min read</span>
                  <span aria-hidden="true" className="mx-2 text-[#cbc4b8]">
                    ·
                  </span>
                  <span>{featured.publishedLabel}</span>
                </p>

                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#111015]">
                  <a
                    href={`/blog/${featured.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/blog/${featured.slug}`);
                    }}
                    className="hover:text-[#5b21b6]"
                  >
                    {featured.title}
                  </a>
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#524e4a]">{featured.excerpt}</p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#e6e2da] bg-[#faf9f6] px-6 py-4 sm:px-7">
              <span className="text-xs font-medium text-[#524e4a]">By {featured.authorName}</span>
              <a
                href={`/blog/${featured.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/blog/${featured.slug}`);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5b21b6] whitespace-nowrap shrink-0 hover:underline"
              >
                Read Playbook
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>

          {/* Secondary Article List */}
          <div className="flex flex-col justify-between space-y-5 lg:col-span-6">
            {secondary.map((post) => (
              <article
                key={post.slug}
                className="group flex flex-col gap-4 rounded-2xl border border-[#e0dbd0] bg-white p-5 transition-all duration-200 hover:border-[#b9b2a5] hover:shadow-sm sm:flex-row sm:items-center"
              >
                <a
                  href={`/blog/${post.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/blog/${post.slug}`);
                  }}
                  className="block w-full shrink-0 overflow-hidden rounded-xl border border-[#e6e2da] bg-[#141418] sm:w-40"
                >
                  <ArticleCoverImage post={post} />
                </a>

                <div className="flex-1">
                  <p className="font-mono text-[11px] text-[#524e4a]">
                    <span className="font-semibold text-[#5b21b6]">{post.categoryLabel}</span>
                    <span aria-hidden="true" className="mx-1.5 text-[#cbc4b8]">
                      ·
                    </span>
                    <span>{post.readTimeMinutes} min read</span>
                    <span aria-hidden="true" className="mx-1.5 text-[#cbc4b8]">
                      ·
                    </span>
                    <span>{post.publishedLabel}</span>
                  </p>

                  <h3 className="mt-1.5 font-display text-base font-bold leading-snug text-[#111015]">
                    <a
                      href={`/blog/${post.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/blog/${post.slug}`);
                      }}
                      className="hover:text-[#5b21b6]"
                    >
                      {post.title}
                    </a>
                  </h3>

                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#524e4a]">
                    {post.excerpt}
                  </p>

                  <a
                    href={`/blog/${post.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/blog/${post.slug}`);
                    }}
                    className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#111015] hover:text-[#5b21b6] hover:underline"
                  >
                    Read article
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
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
    <div className="bg-[#faf9f6] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#5b21b6] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Hindara Labs Agency
        </a>

        <div className="mt-6 max-w-3xl border-b border-[#e6e2da] pb-8">
          <p className="font-mono text-xs font-medium tracking-widest text-[#524e4a] uppercase">
            Hindara Labs · Agency Journal &amp; Engineering Playbooks
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111015] sm:text-4xl">
            Insights on Product Engineering, Shopify Plus &amp; Storefront Craft
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#524e4a]">
            Practical architectures, storefront speed playbooks, and e-commerce automation guides
            documented directly by the Hindara Labs engineering team.
          </p>
        </div>

        {/* Category Filter + Search */}
        <div className="mt-8 flex flex-col gap-4 border-b border-[#e6e2da] pb-6 md:flex-row md:items-center md:justify-between">
          <div
            role="group"
            aria-label="Filter articles by topic"
            className="flex flex-wrap items-center gap-1.5"
          >
            {BLOG_CATEGORIES.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategory(tab.id)}
                  aria-pressed={active}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-[#111015] text-white'
                      : 'border border-[#e0dbd0] bg-white text-[#524e4a] hover:text-[#111015]'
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
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#736d66]"
              aria-hidden="true"
            />
            <input
              id="blog-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Shopify, Webflow, Architecture..."
              className="min-h-[42px] w-full rounded-xl border border-[#d6d0c4] bg-white pr-9 pl-9 text-sm text-[#111015] placeholder:text-[#868078] focus:border-[#5b21b6] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear article search"
                className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-1 text-[#736d66] hover:text-[#111015]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {visiblePosts.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#e0dbd0] bg-white p-10 text-center">
            <h2 className="font-display text-lg font-semibold text-[#111015]">
              No insights match &ldquo;{searchQuery}&rdquo;
            </h2>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setSearchQuery('');
              }}
              className="mt-4 inline-flex min-h-[40px] items-center rounded-xl bg-[#5b21b6] px-5 py-2 text-xs font-semibold text-white"
            >
              Show All Articles
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {visiblePosts.map((post) => (
              <article
                key={post.slug}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#e0dbd0] bg-white transition-all duration-200 hover:border-[#b9b2a5] hover:shadow-md"
              >
                <div>
                  <a
                    href={`/blog/${post.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/blog/${post.slug}`);
                    }}
                    className="block overflow-hidden border-b border-[#e6e2da] bg-[#141418]"
                  >
                    <ArticleCoverImage post={post} />
                  </a>
                  <div className="p-6">
                    <p className="font-mono text-xs text-[#524e4a]">
                      <span className="font-semibold text-[#5b21b6]">{post.categoryLabel}</span>
                      <span aria-hidden="true" className="mx-2 text-[#cbc4b8]">
                        ·
                      </span>
                      <span>{post.readTimeMinutes} min read</span>
                      <span aria-hidden="true" className="mx-2 text-[#cbc4b8]">
                        ·
                      </span>
                      <span>{post.publishedLabel}</span>
                    </p>
                    <h2 className="mt-2.5 font-display text-xl font-bold tracking-tight text-[#111015]">
                      <a
                        href={`/blog/${post.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/blog/${post.slug}`);
                        }}
                        className="hover:text-[#5b21b6]"
                      >
                        {post.title}
                      </a>
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#524e4a]">{post.excerpt}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[#e6e2da] bg-[#faf9f6] px-6 py-4">
                  <span className="text-xs font-medium text-[#524e4a]">{post.authorName}</span>
                  <a
                    href={`/blog/${post.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/blog/${post.slug}`);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5b21b6] hover:underline"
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
    <article className="bg-[#faf9f6] py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <a
          href="/blog"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/blog');
          }}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#5b21b6] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All Hindara Labs Insights
        </a>

        <header className="mt-6 border-b border-[#e6e2da] pb-8">
          <p className="font-mono text-xs text-[#524e4a]">
            <span className="font-semibold text-[#5b21b6] uppercase">{post.categoryLabel}</span>
            <span aria-hidden="true" className="mx-2 text-[#cbc4b8]">
              ·
            </span>
            <span>{post.readTimeMinutes} min read</span>
            <span aria-hidden="true" className="mx-2 text-[#cbc4b8]">
              ·
            </span>
            <time dateTime={post.updatedAt}>Updated {post.publishedLabel}</time>
          </p>

          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#111015] sm:text-4xl">
            {post.title}
          </h1>

          <p className="mt-4 text-lg leading-relaxed text-[#45413d]">{post.excerpt}</p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#524e4a]">
            <p>
              Written by{' '}
              <strong className="font-semibold text-[#111015]">{post.authorName}</strong> ·{' '}
              {post.authorRole}
            </p>
            <a
              href={post.relatedServicePath}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(post.relatedServicePath);
              }}
              className="font-semibold text-[#5b21b6] hover:underline"
            >
              {post.relatedServiceLabel} →
            </a>
          </div>
        </header>

        {/* Cover Photograph */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-[#e0dbd0] bg-[#141418]">
          <ArticleCoverImage post={post} />
        </div>

        {/* Key Takeaways Box */}
        <div className="mt-8 rounded-2xl border border-[#e0dbd0] bg-white p-6 sm:p-7">
          <p className="font-mono text-xs font-semibold tracking-wider text-[#5b21b6] uppercase">
            Executive Takeaways
          </p>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#2d2a27]">
            {post.keyTakeaways.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#5b21b6]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Long-form Editorial Body */}
        <div className="mt-10 space-y-9">
          {post.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#111015]">
                {section.heading}
              </h2>
              {section.paragraphs.map((para) => (
                <p key={para.slice(0, 40)} className="text-base leading-relaxed text-[#2d2a27]">
                  {para}
                </p>
              ))}
              {section.bullets && (
                <ul className="space-y-2.5 rounded-xl border border-[#e6e2da] bg-[#f4f1ea] p-5 text-sm leading-relaxed text-[#2d2a27]">
                  {section.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="font-mono font-bold text-[#5b21b6]">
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
        <div className="mt-12 rounded-2xl border border-[#2a2932] bg-[#141418] p-7 text-white sm:p-8">
          <p className="font-mono text-xs tracking-widest text-violet-300 uppercase">
            Partner With Hindara Labs
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold">
            Need this architecture shipped for your website, store, or product?
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-neutral-300">
            Work directly with our principal engineering team on custom storefront rebuilds, Shopify
            Plus integrations, Webflow/Wix AI chatbots, or 0-to-1 web and mobile builds.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="/#hire-me"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/', '#hire-me');
              }}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-xs font-semibold text-[#111015] hover:bg-neutral-200"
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
              className="inline-flex min-h-[42px] items-center rounded-xl border border-[#3a3846] px-4 py-2.5 text-xs font-semibold text-white hover:border-white"
            >
              View Agency Services
            </a>
          </div>
        </div>

        {/* Related Reading */}
        <aside className="mt-12 border-t border-[#e6e2da] pt-10">
          <h2 className="font-display text-xl font-bold text-[#111015]">More Agency Insights</h2>
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {related.map((item) => (
              <a
                key={item.slug}
                href={`/blog/${item.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/blog/${item.slug}`);
                }}
                className="group rounded-2xl border border-[#e0dbd0] bg-white p-5 transition-colors hover:border-[#5b21b6]"
              >
                <p className="font-mono text-[11px] font-semibold text-[#5b21b6]">
                  {item.categoryLabel} · {item.readTimeMinutes} min read
                </p>
                <h3 className="mt-1.5 font-display text-base font-bold text-[#111015] group-hover:text-[#5b21b6]">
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
