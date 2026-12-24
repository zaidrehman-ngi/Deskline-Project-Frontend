import type { Role, TicketPriority, TicketStatus } from "@/lib/types";
import { formatLabel } from "@/utils/format-label";

const statusColors: Record<TicketStatus, string> = {
  OPEN: "bg-blue-50 text-blue-700 ring-blue-200",
  IN_PROGRESS: "bg-amber-50 text-amber-800 ring-amber-200",
  RESOLVED: "bg-green-50 text-green-700 ring-green-200",
  CLOSED: "bg-gray-100 text-gray-600 ring-gray-200",
};

const priorityColors: Record<TicketPriority, string> = {
  LOW: "bg-gray-100 text-gray-600 ring-gray-200",
  MEDIUM: "bg-orange-50 text-orange-700 ring-orange-200",
  HIGH: "bg-red-50 text-red-700 ring-red-200",
};

const roleColors: Record<Role, string> = {
  REQUESTER: "bg-gray-100 text-gray-700 ring-gray-200",
  AGENT: "bg-indigo-50 text-indigo-700 ring-indigo-200",
  ADMIN: "bg-purple-50 text-purple-700 ring-purple-200",
};

function Badge({ label, colors }: { label: string; colors: string }) {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${colors}`}
    >
      {label}
    </span>
  );
}

export function StatusBadge({ status }: { status: TicketStatus }) {
  return <Badge label={formatLabel(status)} colors={statusColors[status]} />;
}

export function PriorityBadge({ priority }: { priority: TicketPriority }) {
  return (
    <Badge label={formatLabel(priority)} colors={priorityColors[priority]} />
  );
}

export function RoleBadge({ role }: { role: Role }) {
  return <Badge label={formatLabel(role)} colors={roleColors[role]} />;
}
