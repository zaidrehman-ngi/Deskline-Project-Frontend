import { getComments } from "@/services/comments.service";
import CommentForm from "./comment-form";
import CommentList from "./comment-list";

type TicketCommentsProps = {
  ticketId: string;
};

export default async function TicketComments({
  ticketId,
}: TicketCommentsProps) {
  const comments = await getComments(ticketId);

  return (
    <section className="space-y-4">
      <h2 className="font-semibold">Comments ({comments.length})</h2>
      <CommentList comments={comments} />
      <CommentForm ticketId={ticketId} />
    </section>
  );
}
