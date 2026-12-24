import { getCurrentUser } from "@/lib/session";
import { getComments } from "@/services/comments.service";
import CommentForm from "./comment-form";
import CommentList from "./comment-list";

type TicketCommentsProps = {
  ticketId: string;
};

export default async function TicketComments({
  ticketId,
}: TicketCommentsProps) {
  const [comments, user] = await Promise.all([
    getComments(ticketId),
    getCurrentUser(),
  ]);
  const canDraft = user?.role === "AGENT" || user?.role === "ADMIN";

  return (
    <section className="space-y-4">
      <h2 className="font-semibold">
        Comments{" "}
        <span className="font-normal text-gray-500">({comments.length})</span>
      </h2>
      <CommentList comments={comments} />
      <CommentForm ticketId={ticketId} canDraft={canDraft} />
    </section>
  );
}
