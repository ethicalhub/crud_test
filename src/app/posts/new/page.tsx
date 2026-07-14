'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import PostForm from '@/components/PostForm';
import { postService } from '@/lib/postService';

export default function CreatePostPage() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (data) => {
    setIsLoading(true);
    try {
      await postService.createPost(data);
      router.push('/');
    } catch (error) {
      console.error('Failed to create post:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Create New Post</h1>
      <PostForm onSubmit={handleSubmit} isLoading={isLoading} />
    </div>
  );
}
