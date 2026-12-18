import { submitTicketEdit } from "@/actions/tickets";
import { getCurrentUser } from "@/lib/session";
import { getCategories } from "@/services/categories.service";
import { getTicket } from "@/services/tickets.service";
import TicketForm from "./ticket-form";

type EditTicketFormProps = {
  params: Promise<{ id: string }>;
};

export default async function EditTicketForm({ params }: EditTicketFormProps) {
  const { id } = await params;
  const [ticket, categories] = await Promise.all([
    getTicket(id),
    getCategories(),
  ]);
  const canChangePriority = (await getCurrentUser())?.role !== "REQUESTER";

  return (
    <TicketForm
      action={submitTicketEdit.bind(null, ticket.id)}
      categories={categories}
      initialValues={{
        title: ticket.title,
        description: ticket.description,
        categoryId: ticket.category.id,
        priority: ticket.priority,
      }}
      submitLabel="Save changes"
      cancelHref={`/tickets/${ticket.id}`}
      showPriority={canChangePriority}
    />
  );
}
