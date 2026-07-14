'use client';

import { postService } from '@/lib/postService';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { useRouter } from 'next/navigation';
import PostForm from '@/components/PostForm';

export default function EditPostPage() {
  const params = useParams()
  const router = useRouter();
  const postId = parseInt(params.id);

  const [post, setPost] = useState(null);

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');



  useEffect(() => {
    const loadPost = async () => {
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
  }, [postId]);

  const handleSubmit = async (data) => {
    setIsSaving(true);
    try {
      await postService.updatePost(postId, data);
      router.push(`/posts/${postId}`);
    } catch (err) {
      console.error('Failed to update post:', err);
      throw err;
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="text-center text-gray-500">Loading...</div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-200 rounded p-4 text-red-700 mb-4">
          {error || 'Post not found'}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Edit Post</h1>
      <PostForm initialData={post} onSubmit={handleSubmit} isLoading={isSaving} />
    </div>
  );
}
