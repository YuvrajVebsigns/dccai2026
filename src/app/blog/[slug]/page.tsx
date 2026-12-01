'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowRight, ArrowUpLeft, ArrowUpRight, CalendarDays, Link2, X } from 'lucide-react';
import { FaFacebookF, FaInstagram, FaWhatsapp, FaXTwitter } from 'react-icons/fa6';
import { useEffect, useRef, useState } from 'react';
import useScrollAnimation from '../../../hooks/useScrollAnimation';
import BlogCommentsPanel from '@/components/BlogCommentsPanel';
import BlogsLoadingSpinner from '@/components/BlogsLoadingSpinner';
import {
  fetchWebsiteBlogBySlug,
  fetchWebsiteBlogs,
  type WebsiteBlogContentBlock,
  type WebsiteBlogDetailItem,
  type WebsiteBlogItem,
} from '@/services/blogs.service';

function AnimatedBlock({
  children,
  className = '',
  animationClass = 'animate-fade-in',
  initialTransform = 'translateY(24px)',
}: {
  children: React.ReactNode;
  className?: string;
  animationClass?: string;
  initialTransform?: string;
}) {
  const ref = useScrollAnimation<HTMLDivElement>({ animationClass, initialTransform });

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

function formatPublishedDate(value?: string) {
  if (!value) return '';

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return '';

  return parsed.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

function formatAuthorPostDate(value?: string) {
  if (!value) return '';

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return '';

  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function getStringValue(value: unknown) {
  return typeof value === 'string' ? value.trim() : '';
}

function getAuthorLinkedInUrl(author?: WebsiteBlogDetailItem['author']) {
  if (!author?.socialLinks) return '';

  if (typeof author.socialLinks === 'string') {
    const value = author.socialLinks.trim();
    return value.includes('linkedin') ? value : '';
  }

  if (typeof author.socialLinks !== 'object') return '';

  const links = author.socialLinks as Record<string, unknown>;
  const value =
    (typeof links.linkedin === 'string' && links.linkedin) ||
    (typeof links.linkedIn === 'string' && links.linkedIn) ||
    (typeof links.linkedinUrl === 'string' && links.linkedinUrl) ||
    '';

  return value.trim();
}

function getBlogImage(blog?: WebsiteBlogDetailItem | null) {
  return blog?.featureImage || blog?.seo?.ogImage || '/assets/blogs/blog-1.webp';
}

function getBlogContentBlocks(blog?: WebsiteBlogDetailItem | null) {
  return Array.isArray(blog?.content?.blocks) ? blog.content.blocks : [];
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function renderBlock(block: WebsiteBlogContentBlock | null | undefined, index: number) {
  if (!isObject(block)) return null;

  const key = typeof block.id === 'string' ? block.id : `${String(block.type ?? 'block')}-${index}`;
  const type = typeof block.type === 'string' ? block.type.toLowerCase() : '';
  const data = isObject(block.data) ? block.data : undefined;

  if (type === 'header') {
    const level = typeof data?.level === 'number' ? data.level : 2;
    const text = typeof data?.text === 'string' ? data.text.trim() : '';
    if (!text) return null;

    if (level <= 2) return <h2 key={key}>{text}</h2>;
    return <h3 key={key}>{text}</h3>;
  }

  if (type === 'paragraph') {
    const text = typeof data?.text === 'string' ? data.text.trim() : '';
    if (!text) return null;

    return (
      <p
        key={key}
        style={{ marginBottom: '18px', lineHeight: 1.8 }}
        dangerouslySetInnerHTML={{ __html: text }}
      />
    );
  }

  if (type === 'list') {
    const items = Array.isArray(data?.items)
      ? data.items.filter((item): item is string => typeof item === 'string')
      : [];

    if (!items.length) return null;

    return (
      <ul key={key} className="overview-list">
        {items.map((item) => (
          <li key={item}>
            <strong>{item}</strong>
          </li>
        ))}
      </ul>
    );
  }

  if (type === 'image') {
    const file = isObject(data?.file) ? data.file : undefined;
    const url = typeof file?.url === 'string' ? file.url : '';
    if (!url) return null;

    return (
      <div key={key} style={{ margin: '24px 0' }}>
        <Image
          src={url}
          alt={typeof data?.caption === 'string' ? data.caption : 'Blog image'}
          width={1200}
          height={675}
          unoptimized
        />
      </div>
    );
  }

  if (type === 'quote') {
    const text = typeof data?.text === 'string' ? data.text.trim() : '';
    if (!text) return null;

    return (
      <blockquote
        key={key}
        style={{ margin: '24px 0', paddingLeft: '18px', borderLeft: '3px solid #d11f26' }}
      >
        {text}
      </blockquote>
    );
  }

  if (type === 'delimiter') {
    return <hr key={key} style={{ margin: '24px 0' }} />;
  }

  return null;
}

export default function BlogDetailsPage() {
  const params = useParams<{ slug?: string | string[] }>();
  const slug = Array.isArray(params?.slug) ? params.slug[0] : (params?.slug ?? '');

  const [blog, setBlog] = useState<WebsiteBlogDetailItem | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showShareOptions, setShowShareOptions] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [showAuthorCard, setShowAuthorCard] = useState(false);
  const [authorPosts, setAuthorPosts] = useState<WebsiteBlogItem[]>([]);
  const [isLoadingAuthorPosts, setIsLoadingAuthorPosts] = useState(false);
  const [authorPostsError, setAuthorPostsError] = useState<string | null>(null);
  const commentsContainerRef = useRef<HTMLDivElement>(null);
  const commentsPopoverRef = useRef<HTMLElement>(null);
  const authorTriggerRef = useRef<HTMLButtonElement>(null);
  const authorCardRef = useRef<HTMLElement>(null);
  const copyFeedbackTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (copyFeedbackTimeoutRef.current) {
        clearTimeout(copyFeedbackTimeoutRef.current);
      }
    },
    [],
  );

  useEffect(() => {
    if (!showComments && !showAuthorCard) return;

    function handlePointerDown(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !commentsContainerRef.current?.contains(event.target) &&
        !commentsPopoverRef.current?.contains(event.target) &&
        !authorTriggerRef.current?.contains(event.target) &&
        !authorCardRef.current?.contains(event.target)
      ) {
        setShowComments(false);
        setShowAuthorCard(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setShowComments(false);
        setShowAuthorCard(false);
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [showComments, showAuthorCard]);

  useEffect(() => {
    let isMounted = true;

    async function loadBlog() {
      if (!slug) {
        if (isMounted) {
          setError('Blog slug is missing.');
          setIsLoading(false);
        }
        return;
      }

      setIsLoading(true);
      setError(null);

      try {
        const response = await fetchWebsiteBlogBySlug(slug);

        if (isMounted) {
          setBlog(response);
          setError(response ? null : 'Blog not found.');
        }
      } catch (fetchError) {
        if (isMounted) {
          setBlog(null);
          setError(fetchError instanceof Error ? fetchError.message : 'Failed to load blog');
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadBlog();

    return () => {
      isMounted = false;
    };
  }, [slug]);

  if (isLoading) {
    return (
      <main className="blog-detail-page">
        <BlogsLoadingSpinner />
      </main>
    );
  }

  if (error || !blog) {
    return (
      <main className="not-found-page">
        <Image src="/assets/404.png" alt="Blog Not Found" width={700} height={500} />

        <h1>Blog Not Found</h1>

        <p>
          The article you&apos;re looking for may have been moved, removed, or is no longer
          available. Discover our latest blogs and stay informed with fresh insights.
        </p>

        <Link href="/blog" className="backbutton">
          <div className="backbutton-icon">
            <ArrowUpLeft size={18} />
          </div>

          <span>Back to Blog</span>
        </Link>
      </main>
    );
  }

  const displayTitle = blog.title;
  const displayDescription = blog.excerpt?.trim() || blog.seo?.metaDescription?.trim() || '';
  const displayDate = formatPublishedDate(blog.publishedAt);
  const displayAuthor = getStringValue(blog.author?.name) || getStringValue(blog.author?.fullName);
  const authorImage = getStringValue(blog.author?.profileImage);
  const authorCompanyData = blog.author?.company;
  const authorCompany =
    typeof authorCompanyData === 'string'
      ? getStringValue(authorCompanyData)
      : getStringValue(authorCompanyData?.name);
  const authorDesignation =
    getStringValue(blog.author?.designation) ||
    (typeof authorCompanyData === 'object' && authorCompanyData
      ? getStringValue(authorCompanyData.designation)
      : '');
  const authorLinkedInUrl = getAuthorLinkedInUrl(blog.author);
  const authorSlug = (displayAuthor || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  const otherAuthorPosts = authorPosts.filter((post) => post.id !== blog.id);
  const displayImage = getBlogImage(blog);
  const contentBlocks = getBlogContentBlocks(blog);
  const shareUrl = typeof window !== 'undefined' ? `${window.location.origin}/blog/${slug}` : '';

  function openExternal(url: string) {
    try {
      window.open(url, '_blank', 'noopener');
    } catch (_) {
      // ignore
    }
  }
  async function handleShareWhatsApp() {
    const waUrl = `https://web.whatsapp.com/send?text=${encodeURIComponent(shareUrl)}`;
    openExternal(waUrl);
    setShowShareOptions(false);
  }

  async function handleShareFacebook() {
    const fbUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
    openExternal(fbUrl);
    setShowShareOptions(false);
  }

  async function handleShareTwitter() {
    const twUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(displayTitle || '')}&url=${encodeURIComponent(shareUrl)}`;
    openExternal(twUrl);
    setShowShareOptions(false);
  }

  async function handleShareInstagram() {
    const igWeb = `https://www.instagram.com/?url=${encodeURIComponent(shareUrl)}`;
    openExternal(igWeb);
    setShowShareOptions(false);
  }

  // minimal helpers kept; unused icon components removed to satisfy linter

  async function copyLinkToClipboard() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setLinkCopied(true);
      if (copyFeedbackTimeoutRef.current) {
        clearTimeout(copyFeedbackTimeoutRef.current);
      }
      copyFeedbackTimeoutRef.current = setTimeout(() => {
        setLinkCopied(false);
        copyFeedbackTimeoutRef.current = null;
      }, 3000);
    } catch (_) {
      // ignore
    }
  }

  async function toggleAuthorCard() {
    setShowComments(false);
    setShowAuthorCard((isOpen) => !isOpen);

    if (!showAuthorCard && displayAuthor) {
      setIsLoadingAuthorPosts(true);
      setAuthorPostsError(null);

      try {
        const response = await fetchWebsiteBlogs(1, 10, displayAuthor);
        setAuthorPosts(
          response.data.data.filter((post) => {
            if (post.id === blog?.id) return false;
            return (
              !blog?.author?.id ||
              post.author?.id === blog.author.id ||
              getStringValue(post.author?.name) === displayAuthor
            );
          }),
        );
      } catch (fetchError) {
        setAuthorPosts([]);
        setAuthorPostsError(
          fetchError instanceof Error ? fetchError.message : 'Failed to load author articles.',
        );
      } finally {
        setIsLoadingAuthorPosts(false);
      }
    }
  }

  return (
    <main className="blog-detail-page">
      <article className="blogpage-card blogpage-stacked">
        <AnimatedBlock
          className="blogpage-media"
          animationClass="animate-fade-in"
          initialTransform="translateY(28px)"
        >
          <Image
            src={displayImage}
            alt={displayTitle}
            fill
            priority
            className="blogpage-media-image"
            unoptimized
          />
        </AnimatedBlock>

        <div className="blogpage-body blog-detail-layout">
          <AnimatedBlock
            className="blog-detail-header"
            animationClass="animate-fade-in-left"
            initialTransform="translateX(-24px)"
          >
            <div className="blog-detail-heading-row">
              <h1 className="blogpage-title blog-detail-title">{displayTitle}</h1>
              <div
                className="blog-comments-control blog-comments-control-shifted"
                ref={commentsContainerRef}
              >
                <button
                  type="button"
                  className="blog-comments-image-trigger"
                  aria-label={showComments ? 'Hide comments' : 'Show comments'}
                  aria-expanded={showComments}
                  aria-controls="blog-comments-popover"
                  onClick={() => {
                    setShowAuthorCard(false);
                    setShowComments((current) => !current);
                  }}
                >
                  <Image
                    src="/assets/blogs/blog-comments-button.webp"
                    alt=""
                    width={48}
                    height={48}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </AnimatedBlock>

          {showComments ? (
            <aside
              className="blog-comments-popover"
              id="blog-comments-popover"
              aria-label="Comments"
              ref={commentsPopoverRef}
            >
              <div className="blog-comments-popover-header">
                <h2>Comments</h2>
                <button
                  type="button"
                  aria-label="Close comments"
                  onClick={() => setShowComments(false)}
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>
              <div className="blog-comments-popover-content">
                <BlogCommentsPanel blogId={String(blog.id)} />
              </div>
            </aside>
          ) : null}

          {showAuthorCard ? (
            <aside
              ref={authorCardRef}
              className="blog-author-card blog-author-card--detail"
              id="blog-author-profile"
              aria-label={`${displayAuthor} author profile`}
            >
              <header className="blog-author-card-header">
                <div className="blog-author-card-portrait">
                  {authorImage ? (
                    <Image
                      className="blog-author-card-avatar"
                      src={authorImage}
                      alt={displayAuthor || 'Blog author'}
                      width={180}
                      height={180}
                      unoptimized
                    />
                  ) : (
                    <span className="blog-author-card-avatar blog-author-card-avatar--initials">
                      {displayAuthor?.slice(0, 1).toUpperCase()}
                    </span>
                  )}
                </div>

                <div className="blog-author-card-identity">
                  <h2>{displayAuthor}</h2>
                  <div className="blog-author-card-meta">
                    <p>
                      {authorDesignation ? <span>{authorDesignation}</span> : null}
                      {authorDesignation && authorCompany ? <span> at </span> : null}
                      {authorCompany ? (
                        <strong className="blog-author-card-company">{authorCompany}</strong>
                      ) : null}
                    </p>
                  </div>

                  {authorLinkedInUrl ? (
                    <a
                      className="blog-author-card-linkedin"
                      href={authorLinkedInUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${displayAuthor} on LinkedIn`}
                    >
                      <span className="blog-author-card-linkedin-icon" aria-hidden="true">
                        in
                      </span>
                    </a>
                  ) : null}
                </div>

                <button
                  type="button"
                  className="blog-author-card-close"
                  aria-label="Close author profile"
                  onClick={() => setShowAuthorCard(false)}
                >
                  <X size={18} />
                </button>
              </header>

              <svg
                className="blog-author-card-detail-decoration"
                viewBox="0 0 370 110"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M 0 110 C 76 72, 230 58, 370 0 L 370 110 Z" fill="#f8e5e9" />
                <path d="M 143 110 C 216 75, 314 38, 370 20 L 370 110 Z" fill="#e5ae32" />
                <path d="M 163 110 C 236 77, 322 45, 370 27 L 370 110 Z" fill="#a40023" />
              </svg>

              <div className="blog-author-card-more">
                <h3>Latest insights</h3>

                {isLoadingAuthorPosts ? (
                  <p className="blog-author-card-status">Loading articles...</p>
                ) : authorPostsError ? (
                  <p className="blog-author-card-status">{authorPostsError}</p>
                ) : (
                  <>
                    {otherAuthorPosts.slice(0, 4).map((post) => (
                      <Link
                        className="blog-author-card-post"
                        href={`/blog/${post.slug}`}
                        key={post.id}
                      >
                        <span className="blog-author-card-post-content">
                          <strong>{post.title}</strong>
                          {post.publishedAt ? (
                            <small>
                              <CalendarDays size={16} aria-hidden="true" />
                              <span>{formatAuthorPostDate(post.publishedAt)}</span>
                            </small>
                          ) : null}
                        </span>
                        <span className="blog-author-card-post-arrow" aria-hidden="true">
                          <ArrowRight size={22} />
                        </span>
                      </Link>
                    ))}

                    {otherAuthorPosts.length === 0 ? (
                      <p className="blog-author-card-status">
                        No other articles are available yet.
                      </p>
                    ) : null}
                  </>
                )}

                {blog.author?.id && authorSlug ? (
                  <Link className="blog-author-card-all-posts" href={`/blog/author/${authorSlug}`}>
                    <span>View All Posts</span>
                    <ArrowRight size={26} aria-hidden="true" />
                  </Link>
                ) : null}
              </div>
            </aside>
          ) : null}

          <AnimatedBlock
            className="blog-detail-main"
            animationClass="animate-fade-in-left"
            initialTransform="translateX(-24px)"
          >
            {displayDescription ? (
              <p className="blog-detail-description">{displayDescription}</p>
            ) : null}

            {displayDate ? (
              <p className="blog-detail-published">Published on {displayDate}</p>
            ) : null}

            {displayAuthor ? (
              <div className="blogpage-author">
                <span className="blogpage-author-label">By</span>{' '}
                <button
                  ref={authorTriggerRef}
                  type="button"
                  className="blog-author-trigger"
                  aria-expanded={showAuthorCard}
                  aria-controls="blog-author-profile"
                  onClick={toggleAuthorCard}
                >
                  {displayAuthor}
                </button>
              </div>
            ) : null}

            <div className="blog-detail-content">
              {contentBlocks.map((block, index) => renderBlock(block, index))}
            </div>

            <AnimatedBlock
              className="blog-detail-actions"
              animationClass="animate-fade-in"
              initialTransform="translateY(18px)"
            >
              <Link href="/blog" className="backbutton">
                <div className="backbutton-icon">
                  <ArrowUpLeft size={18} />
                </div>
                <span>Back to Blog</span>
              </Link>

              <div className="share-container">
                <button
                  type="button"
                  className="backbutton"
                  onClick={() => {
                    setShowShareOptions((isOpen) => !isOpen);
                    setLinkCopied(false);
                    if (copyFeedbackTimeoutRef.current) {
                      clearTimeout(copyFeedbackTimeoutRef.current);
                      copyFeedbackTimeoutRef.current = null;
                    }
                  }}
                  aria-expanded={showShareOptions}
                  aria-controls="blog-share-options"
                  id="share-button"
                >
                  <div className="backbutton-icon">
                    <ArrowUpRight size={18} />
                  </div>
                  <span>Share Blog</span>
                </button>

                {showShareOptions ? (
                  <div
                    className="share-popup"
                    id="blog-share-options"
                    role="group"
                    aria-label="Share this blog"
                  >
                    <button
                      type="button"
                      onClick={handleShareWhatsApp}
                      className="share-option whatsapp"
                      aria-label="Share on WhatsApp"
                    >
                      <FaWhatsapp aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={handleShareFacebook}
                      className="share-option facebook"
                      aria-label="Share on Facebook"
                    >
                      <FaFacebookF aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={handleShareTwitter}
                      className="share-option twitter"
                      aria-label="Share on X"
                    >
                      <FaXTwitter aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={handleShareInstagram}
                      className="share-option instagram"
                      aria-label="Open Instagram"
                    >
                      <FaInstagram aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={copyLinkToClipboard}
                      className="share-option copy"
                      aria-label="Copy blog link"
                    >
                      <Link2 size={17} aria-hidden="true" />
                    </button>
                  </div>
                ) : null}
                {linkCopied ? (
                  <span className="blog-share-feedback" role="status">
                    Link copied
                  </span>
                ) : null}
              </div>
            </AnimatedBlock>
          </AnimatedBlock>
        </div>
      </article>
    </main>
  );
}
