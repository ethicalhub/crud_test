'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { postService } from '@/lib/postService';

export default function PostDetailPage() {
  const params = useParams();
  let id = params?.id


  const [post, setPost] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadPost = async () => {
      if (!id) {
        setError('No post id provided');
        setIsLoading(false);
        return;
      }

      const postId = Number(id);
      if (Number.isNaN(postId)) {
        setError('Invalid post id');
        setIsLoading(false);
        return;
      }

      try {
        const data = await postService.getPostById(postId);
        setPost(data);
      } catch (err) {
        setError('Failed to load post');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    loadPost();
  }, [id]);

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center text-gray-500">Loading...</div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-200 rounded p-4 text-red-700 mb-4">
          {error || 'Post not found'}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link href="/" className="text-blue-500 hover:underline mb-4 inline-block">
        ← Back to Posts
      </Link>

      <article className="bg-white border border-gray-200 rounded-lg p-8 shadow-sm">
        <h1 className="text-4xl font-bold mb-4 text-gray-900">{post.title}</h1>

        <div className="text-sm text-gray-500 mb-6 pb-6 border-b border-gray-200">
          Posted by User {post.userId}
        </div>

        <div className="prose prose-sm max-w-none mb-8">
          <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
            {post.body}
          </p>
        </div>
      </article>
    </div>
  );
}
