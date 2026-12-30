import { notFound } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { getCategories } from "@/services/categories.service";
import AddCategoryForm from "./add-category-form";
import CategoryRow from "./category-row";

export default async function CategoriesList() {
  const user = await getCurrentUser();
  if (user?.role !== "ADMIN") {
    notFound();
  }

  const categories = await getCategories();

  return (
    <div className="space-y-4">
      <AddCategoryForm />

      {categories.length === 0 ? (
        <div className="card p-10 text-center">
          <p className="font-medium text-gray-900">No categories yet.</p>
          <p className="mt-1 text-sm text-gray-500">
            Add one above so people can file tickets under it.
          </p>
        </div>
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
              <tr>
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((category) => (
                <CategoryRow key={category.id} category={category} />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
