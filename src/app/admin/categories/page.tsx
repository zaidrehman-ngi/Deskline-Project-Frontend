import { Suspense } from "react";
import CategoriesList from "@/components/admin/categories-list";
import Loader from "@/components/ui/loader";
import PageHeader from "@/components/ui/page-header";
import SectionErrorBoundary from "@/components/ui/section-error-boundary";

export default function CategoriesPage() {
  return (
    <div>
      <PageHeader
        title="Categories"
        description="Add, rename or delete the categories people file tickets under."
      />
      <SectionErrorBoundary message="Categories could not be loaded. Please try again.">
        <Suspense fallback={<Loader text="Loading categories..." />}>
          <CategoriesList />
        </Suspense>
      </SectionErrorBoundary>
    </div>
  );
}
