import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import type { BlogPost } from '../data/content';

interface BlogViewProps {
  posts: BlogPost[];
  subtitle: string;
}

export function BlogView({ posts, subtitle }: BlogViewProps) {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  if (selectedPost) {
    return (
      <article className="animate-view-in mx-auto max-w-[680px] px-6 pb-20 pt-8 sm:px-10">
        <button
          type="button"
          onClick={() => setSelectedPost(null)}
          className="inline-flex cursor-pointer items-center gap-2 text-[14px] font-medium text-[#6B6B6B] transition-colors hover:text-[#0A0A0A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A]"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.8} />
          <span>Back to Blog</span>
        </button>

        <header className="mt-8 border-b border-[#EAEAEA] pb-8">
          <p className="text-[13.5px] text-[#737373]">
            {selectedPost.topic} <span aria-hidden="true">·</span> {selectedPost.date}{' '}
            <span aria-hidden="true">·</span> {selectedPost.readTime}
          </p>
          <h1 className="font-display mt-3 text-3xl font-extrabold leading-tight tracking-[-0.025em] text-[#0A0A0A] sm:text-4xl [text-wrap:balance]">
            {selectedPost.title}
          </h1>
        </header>

        <div className="mt-8 space-y-6 text-[16.5px] leading-[1.78] text-[#333333]">
          {selectedPost.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </article>
    );
  }

  return (
    <div className="animate-view-in mx-auto max-w-[780px] px-6 pb-20 pt-8 sm:px-12">
      <div className="border-b border-[#EAEAEA] pb-8">
        <h1 className="font-display text-4xl font-extrabold tracking-[-0.03em] text-[#0A0A0A] sm:text-5xl">
          Notes &amp; essays
        </h1>
        <p className="mt-3 max-w-md text-[16px] leading-relaxed text-[#4A4A4A]">{subtitle}</p>
      </div>

      {posts.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-dashed border-[#D4D4D4] px-6 py-12 text-center text-[15px] text-[#737373]">
          No blog posts yet. Add articles from the Admin Panel.
        </p>
      ) : (
        <div className="divide-y divide-[#EAEAEA]">
          {posts.map((post) => (
            <button
              key={post.id}
              type="button"
              onClick={() => setSelectedPost(post)}
              className="group block w-full cursor-pointer py-8 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A]"
            >
              <p className="text-[13px] text-[#737373]">
                {post.topic} <span aria-hidden="true">·</span> {post.date}{' '}
                <span aria-hidden="true">·</span> {post.readTime}
              </p>
              <h2 className="font-display mt-2 text-2xl font-bold tracking-[-0.02em] text-[#0A0A0A] transition-opacity duration-150 group-hover:opacity-70">
                {post.title}
              </h2>
              <p className="mt-2.5 max-w-[62ch] text-[15.5px] leading-relaxed text-[#525252]">
                {post.excerpt}
              </p>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
