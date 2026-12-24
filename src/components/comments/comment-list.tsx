import { RoleBadge } from "@/components/ui/badge";
import type { Comment } from "@/lib/types";
import { formatDateTime } from "@/utils/format-date";

type CommentListProps = {
  comments: Comment[];
};

export default function CommentList({ comments }: CommentListProps) {
  if (comments.length === 0) {
    return (
      <p className="card p-5 text-center text-sm text-gray-500">
        No comments yet.
      </p>
    );
  }

  return (
    <ul className="space-y-3">
      {comments.map((comment) => (
        <li key={comment.id} className="card flex gap-3 p-4">
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-100 text-sm font-semibold text-gray-600"
          >
            {comment.author.name.charAt(0).toUpperCase()}
          </span>
          <div className="min-w-0 flex-1">
            <div className="mb-1 flex flex-wrap items-center gap-2 text-sm">
              <span className="font-medium">{comment.author.name}</span>
              <RoleBadge role={comment.author.role} />
              <span className="text-gray-500">
                {formatDateTime(comment.createdAt)}
              </span>
            </div>
            <p className="whitespace-pre-wrap text-sm leading-relaxed text-gray-800">
              {comment.body}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
