import AssistantChat from "@/components/assistant/assistant-chat";
import PageHeader from "@/components/ui/page-header";

export default function AssistantPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        title="Assistant"
        description="Ask about your own tickets or get quick IT help. It only sees tickets you raised or are assigned to."
      />
      <AssistantChat />
    </div>
  );
}
