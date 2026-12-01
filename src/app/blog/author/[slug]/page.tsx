'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Heart, MessageCircle } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import BlogsLoadingSpinner from '@/components/BlogsLoadingSpinner';
import {
  fetchWebsiteBlogs,
  submitWebsiteBlogLike,
  type WebsiteBlogItem,
} from '@/services/blogs.service';

const LIKED_BLOGS_KEY = 'likedBlogs';

function getString(value: unknown) {
  return typeof value === 'string' ? value.trim() : '';
}

function getAuthorName(blog?: WebsiteBlogItem) {
  if (!blog) return '';
  return getString(blog.author?.name) || getString(blog.author?.fullName);
}

function toAuthorSlug(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function getBlogDescription(blog: WebsiteBlogItem) {
  return getString(blog.excerpt) || getString(blog.seo?.metaDescription);
}

function getBlogImage(blog: WebsiteBlogItem) {
  return blog.featureImage || blog.seo?.ogImage || '/assets/blogs/blog-1.png';
}

function readLikedBlogIds() {
  try {
    const stored = window.localStorage.getItem(LIKED_BLOGS_KEY);
    const value: unknown = stored ? JSON.parse(stored) : [];
    return Array.isArray(value) ? new Set(value.map(String)) : new Set<string>();
  } catch {
    return new Set<string>();
  }
}

function saveLikedBlogIds(ids: Set<string>) {
  try {
    window.localStorage.setItem(LIKED_BLOGS_KEY, JSON.stringify(Array.from(ids)));
  } catch {
    // Keep the current page state if local storage is unavailable.
  }
}

export default function AuthorBlogsPage() {
  const params = useParams<{ slug?: string | string[] }>();
  const slug = (Array.isArray(params.slug) ? params.slug[0] : params.slug) ?? '';
  const [blogs, setBlogs] = useState<WebsiteBlogItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [likedBlogIds, setLikedBlogIds] = useState<Set<string>>(new Set());
  const [likeCounts, setLikeCounts] = useState<Record<string, number>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLikedBlogIds(readLikedBlogIds());
  }, []);

  useEffect(() => {
    let isMounted = true;

    async function loadAuthorBlogs() {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetchWebsiteBlogs(1, 100);
        if (isMounted) {
          setBlogs(response.data?.data ?? []);
        }
      } catch (fetchError) {
        if (isMounted) {
          setBlogs([]);
          setError(
            fetchError instanceof Error ? fetchError.message : 'Failed to load author posts.',
          );
        }
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    loadAuthorBlogs();

    return () => {
      isMounted = false;
    };
  }, []);

  const authorBlogs = useMemo(
    () => blogs.filter((blog) => toAuthorSlug(getAuthorName(blog)) === slug),
    [blogs, slug],
  );
  const authorName = getAuthorName(authorBlogs[0]) || slug.replace(/-/g, ' ');
  const filteredBlogs = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) return authorBlogs;

    return authorBlogs.filter((blog) =>
      [blog.title, getBlogDescription(blog), getAuthorName(blog)]
        .join(' ')
        .toLowerCase()
        .includes(query),
    );
  }, [authorBlogs, searchTerm]);

  async function handleLike(blog: WebsiteBlogItem) {
    const blogId = String(blog.id);
    const wasLiked = likedBlogIds.has(blogId);

    if (wasLiked) {
      const nextLiked = new Set(likedBlogIds);
      nextLiked.delete(blogId);
      setLikedBlogIds(nextLiked);
      saveLikedBlogIds(nextLiked);
      setLikeCounts((counts) => ({
        ...counts,
        [blogId]: Math.max(0, (counts[blogId] ?? blog.engagement?.likes ?? 0) - 1),
      }));
      return;
    }

    const nextLiked = new Set(likedBlogIds);
    nextLiked.add(blogId);
    setLikedBlogIds(nextLiked);
    saveLikedBlogIds(nextLiked);
    setLikeCounts((counts) => ({
      ...counts,
      [blogId]: (counts[blogId] ?? blog.engagement?.likes ?? 0) + 1,
    }));

    try {
      await submitWebsiteBlogLike(blog.id);
    } catch {
      const rolledBack = new Set(nextLiked);
      rolledBack.delete(blogId);
      setLikedBlogIds(rolledBack);
      saveLikedBlogIds(rolledBack);
      setLikeCounts((counts) => ({
        ...counts,
        [blogId]: Math.max(0, (counts[blogId] ?? 1) - 1),
      }));
    }
  }

  return (
    <main className="blog-author-page">
      <div className="blog-author-page-container">
        <h1>More insights from {authorName}</h1>

        <div className="blog-author-page-toolbar">
          <Link className="blog-author-back" href="/blog">
            <ArrowLeft size={13} aria-hidden="true" />
            <span>Back</span>
          </Link>

          <form
            className="blog-author-search"
            role="search"
            onSubmit={(event) => event.preventDefault()}
          >
            <input
              type="search"
              placeholder="Search blogs, topics or authors"
              aria-label="Search this author's posts"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
            <button type="submit">Search</button>
          </form>
        </div>

        {error ? <p className="blog-author-page-message">{error}</p> : null}

        {isLoading ? (
          <BlogsLoadingSpinner />
        ) : !error && filteredBlogs.length === 0 ? (
          <p className="blog-author-page-message">
            {authorBlogs.length ? 'No posts match your search.' : 'No posts found for this author.'}
          </p>
        ) : null}

        {!isLoading && !error ? (
          <div className="blog-author-posts-grid">
            {filteredBlogs.map((blog, index) => {
              const liked = likedBlogIds.has(String(blog.id));
              const likes = likeCounts[String(blog.id)] ?? blog.engagement?.likes ?? 0;
              const comments = blog.engagement?.commentsCount ?? 0;

              return (
                <article className="blogpage-card" key={blog.id}>
                  <Link
                    className="blog-author-post-image blogpage-image-wrap"
                    href={`/blog/${blog.slug}`}
                    aria-label={`Read ${blog.title}`}
                  >
                    <Image
                      src={getBlogImage(blog)}
                      alt={blog.title}
                      width={420}
                      height={260}
                      className="blogpage-image"
                      priority={index === 0}
                      unoptimized
                    />
                  </Link>

                  <div className="blogpage-content">
                    <h2 className="blogpage-heading blogpage-heading-fixed">{blog.title}</h2>
                    <p className="blogpage-author">
                      <span>By</span> <strong>{getAuthorName(blog)}</strong>
                    </p>
                    {getBlogDescription(blog) ? (
                      <p className="blogpage-description">{getBlogDescription(blog)}</p>
                    ) : null}

                    <div className="blogpage-footer">
                      <Link href={`/blog/${blog.slug}`} className="blogpage-readmore">
                        Read More
                        <span className="blogpage-arrow">
                          <ArrowUpRight size={12} aria-hidden="true" />
                        </span>
                      </Link>

                      <div className="blogpage-engagement">
                        <button
                          type="button"
                          className={`blogpage-engagement-item ${liked ? 'liked' : ''}`}
                          aria-label={`${likes} likes`}
                          aria-pressed={liked}
                          onClick={() => handleLike(blog)}
                        >
                          <Heart size={14} fill={liked ? 'currentColor' : 'none'} />
                          <span>{likes}</span>
                        </button>
                        <span
                          className="blogpage-engagement-item"
                          aria-label={`${comments} comments`}
                        >
                          <MessageCircle size={14} />
                          <span>{comments}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : null}
      </div>
    </main>
  );
}
