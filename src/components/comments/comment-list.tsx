import type { Comment } from "@/lib/types";
import { formatDateTime } from "@/utils/format-date";
import { formatLabel } from "@/utils/format-label";

type CommentListProps = {
  comments: Comment[];
};

export default function CommentList({ comments }: CommentListProps) {
  if (comments.length === 0) {
    return <p className="text-sm text-gray-500">No comments yet.</p>;
  }

  return (
    <ul className="space-y-3">
      {comments.map((comment) => (
        <li key={comment.id} className="rounded border bg-white p-4">
          <div className="mb-1 flex flex-wrap items-baseline gap-2 text-sm">
            <span className="font-medium">{comment.author.name}</span>
            <span className="rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-600">
              {formatLabel(comment.author.role)}
            </span>
            <span className="text-gray-500">
              {formatDateTime(comment.createdAt)}
            </span>
          </div>
          <p className="whitespace-pre-wrap text-gray-700">{comment.body}</p>
        </li>
      ))}
    </ul>
  );
}
