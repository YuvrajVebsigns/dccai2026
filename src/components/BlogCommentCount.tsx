'use client';

import { MessageCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { fetchWebsiteBlogComments, type WebsiteBlogComment } from '@/services/blogs.service';

type BlogCommentCountProps = {
  blogId: string;
};

function countApprovedComments(comments: WebsiteBlogComment[]) {
  return comments.filter((comment) => comment.isApproved === true).length;
}

export default function BlogCommentCount({ blogId }: BlogCommentCountProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let isMounted = true;

    async function loadApprovedCommentCount() {
      if (!blogId) return;

      const response = await fetchWebsiteBlogComments(blogId);
      if (isMounted) {
        setCount(countApprovedComments(response.data ?? []));
      }
    }

    void loadApprovedCommentCount();

    return () => {
      isMounted = false;
    };
  }, [blogId]);

  return (
    <span className="blogpage-engagement-item" aria-label={`${count} approved comments`}>
      <MessageCircle size={14} />
      <span>{count}</span>
    </span>
  );
}
