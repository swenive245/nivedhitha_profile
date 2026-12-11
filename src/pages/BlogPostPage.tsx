import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Clock } from 'lucide-react';
import { blogPosts } from '../data/blog';
import { CTASection } from '../components/CTASection';
import { PageMeta } from '../components/PageMeta';
import { NotFoundPage } from './NotFoundPage';

export function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    return <NotFoundPage />;
  }

  return (
    <>
      <PageMeta
        title={post.title}
        description={post.excerpt}
        path={`/blog/${post.slug}`}
        type="article"
      />

      <article className="py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#54A5FF] hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to All Insights</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded-full border border-[#54A5FF]/35 bg-[#102642] px-3 py-1 font-semibold text-[#54A5FF]">
              {post.category}
            </span>
            <span className="rounded-full border border-amber-400/35 bg-amber-400/10 px-3 py-1 font-semibold text-amber-200">
              {post.statusLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#A9B8CC]">
              <Clock className="h-3.5 w-3.5 text-[#54A5FF]" aria-hidden="true" />
              <span>{post.readTime}</span>
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {post.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[#A9B8CC] sm:text-lg">
            {post.excerpt}
          </p>

          <div className="mt-10 space-y-8 border-t border-[#54A5FF]/15 pt-8">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-2xl font-bold text-white">{section.heading}</h2>
                <div className="mt-3 space-y-3 text-base leading-relaxed text-[#A9B8CC]">
                  {section.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                {section.bullets && (
                  <ul className="mt-4 space-y-2">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 text-sm text-white">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#54A5FF]"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className="surface-card rounded-2xl p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#54A5FF]">
                Key Takeaway
              </p>
              <p className="mt-2 text-base font-medium text-white">{post.keyTakeaway}</p>
            </div>
          </div>
        </div>
      </article>

      <CTASection />
    </>
  );
}
