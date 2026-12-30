import { Suspense } from "react";
import UsersList from "@/components/admin/users-list";
import Loader from "@/components/ui/loader";
import PageHeader from "@/components/ui/page-header";
import SectionErrorBoundary from "@/components/ui/section-error-boundary";

export default function UsersPage() {
  return (
    <div>
      <PageHeader
        title="Users"
        description="Everyone with a Deskline account, and the role each one has."
      />
      <SectionErrorBoundary message="Users could not be loaded. Please try again.">
        <Suspense fallback={<Loader text="Loading users..." />}>
          <UsersList />
        </Suspense>
      </SectionErrorBoundary>
    </div>
  );
}
