import type { Metadata } from 'next';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Footer from '../../components/Footer';
import Header from '../../components/Header';
import Sidebar from '../../components/Sidebar';
import { publishedPosts } from '../../lib/posts';

export function generateStaticParams() {
  return publishedPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = publishedPosts.find((item) => item.slug === slug);
  return post ? { title: post.title, description: post.excerpt } : {};
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = publishedPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <>
      <Sidebar />
      <Header />
      <main>
        <div className="reading-progress" aria-hidden="true" />
        <article className="border-t border-line bg-background px-6 pt-24 pb-16 sm:px-8 md:py-24">
          <div className="mx-auto max-w-2xl">
            <Link
              href="/blog"
              className="group inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-accent"
            >
              <ArrowLeft
                size={12}
                className="transition-transform duration-200 group-hover:-translate-x-0.5"
              />
              back to blog
            </Link>

            <span className="mt-10 block font-mono text-xs text-accent">Columns · 06</span>
            <h1 className="mt-2 text-2xl font-light tracking-tight text-foreground sm:text-3xl">
              {post.title}
            </h1>

            <p className="mt-3 font-mono text-xs text-faint-foreground">{post.date}</p>

            <div className="mt-8 h-px w-8 bg-accent" />

            <div className="mt-8 space-y-4 text-sm leading-relaxed text-muted-foreground">
              <p>{post.excerpt}</p>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
