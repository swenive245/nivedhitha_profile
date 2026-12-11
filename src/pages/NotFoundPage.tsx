import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';

export function NotFoundPage() {
  return (
    <>
      <PageMeta
        title="Page Not Found"
        description="The page you are looking for could not be found."
        path="/404"
        includeSchema={false}
        noIndex
      />

      <section className="py-24">
        <div className="mx-auto max-w-xl px-4 text-center sm:px-6">
          <span className="inline-flex rounded-full border border-[#54A5FF]/35 bg-[#102642] px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#54A5FF]">
            404
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-4xl">
            Page Not Found
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#A9B8CC]">
            The page you requested may have moved or does not exist. Use the navigation above or
            return to the homepage.
          </p>
          <Link
            to="/"
            className="btn-primary-gradient mt-8 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return to Homepage</span>
          </Link>
        </div>
      </section>
    </>
  );
}
