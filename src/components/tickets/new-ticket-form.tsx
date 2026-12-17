import { submitNewTicket } from "@/actions/tickets";
import { getCategories } from "@/services/categories.service";
import TicketForm from "./ticket-form";

export default async function NewTicketForm() {
  const categories = await getCategories();

  return (
    <TicketForm
      action={submitNewTicket}
      categories={categories}
      initialValues={{
        title: "",
        description: "",
        categoryId: "",
        priority: "MEDIUM",
      }}
      submitLabel="Create ticket"
      cancelHref="/tickets"
    />
  );
}
