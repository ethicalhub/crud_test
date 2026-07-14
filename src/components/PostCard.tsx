/** biome-ignore-all lint/a11y/useButtonType: <explanation> */
import Link from 'next/link';


export default function PostCard({ post, onDelete }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-xl font-semibold text-gray-900 line-clamp-2">
          {post.title}
        </h3>
        <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
          #{post.id}
        </span>
      </div>
      
      <p className="text-gray-600 text-sm mb-4 line-clamp-3">
        {post.body}
      </p>
      
      <div className="text-xs text-gray-500 mb-4">
        User ID: {post.userId}
      </div>
      
      <div className="flex gap-2">
        <Link
          href={`/posts/${post.id}`}
          className="inline-block bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded text-sm transition-colors"
        >
          View
        </Link>
        <Link
          href={`/posts/${post.id}/edit`}
          className="inline-block bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded text-sm transition-colors"
        >
          Edit
        </Link>
        {onDelete && (
          <button
            onClick={() => onDelete(post.id)}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded text-sm transition-colors"
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
}
