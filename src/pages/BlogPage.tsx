import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock } from 'lucide-react';
import { blogCategories, blogPosts, type BlogCategory } from '../data/blog';
import { CTASection } from '../components/CTASection';
import { PageMeta } from '../components/PageMeta';
import { SectionHeading } from '../components/SectionHeading';

export function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | BlogCategory>('All');

  const visiblePosts =
    selectedCategory === 'All'
      ? blogPosts
      : blogPosts.filter((post) => post.category === selectedCategory);

  return (
    <>
      <PageMeta
        title="Digital Marketing Insights & Blog"
        description="Practical articles and sample guides covering SEO, Google Ads, Meta Ads, content marketing, websites and lead generation."
        path="/blog"
      />

      <section className="border-b border-[#54A5FF]/12 bg-[#071426] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Insights & Resources"
            title="Practical Digital Marketing Notes"
            description="Sample and draft editorial guides written in plain business language—easy to extend as new articles are published."
            align="left"
          />
        </div>
      </section>

      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter articles by category">
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                selectedCategory === 'All'
                  ? 'bg-[#2878FF] text-white'
                  : 'border border-[#54A5FF]/25 bg-[#0B1D35] text-[#A9B8CC] hover:border-[#54A5FF]/60 hover:text-white'
              }`}
            >
              All Categories
            </button>
            {blogCategories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    active
                      ? 'bg-[#2878FF] text-white'
                      : 'border border-[#54A5FF]/25 bg-[#0B1D35] text-[#A9B8CC] hover:border-[#54A5FF]/60 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visiblePosts.map((post) => (
              <article
                key={post.slug}
                className="surface-card flex h-full flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#54A5FF]">
                      {post.category}
                    </span>
                    <span className="rounded-full border border-[#54A5FF]/30 bg-[#071426] px-2.5 py-0.5 text-[11px] font-medium text-[#A9B8CC]">
                      {post.statusLabel}
                    </span>
                  </div>

                  <h2 className="mt-3 font-display text-lg font-bold text-white">
                    <Link to={`/blog/${post.slug}`} className="hover:text-[#54A5FF]">
                      {post.title}
                    </Link>
                  </h2>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#A9B8CC]">{post.excerpt}</p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#54A5FF]/15 pt-4 text-xs text-[#A9B8CC]">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-[#54A5FF]" aria-hidden="true" />
                    <span>{post.readTime}</span>
                  </span>
                  <Link
                    to={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 font-semibold text-[#54A5FF] hover:text-white"
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Read Guide</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
