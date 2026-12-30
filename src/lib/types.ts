export type TicketStatus = "OPEN" | "IN_PROGRESS" | "RESOLVED" | "CLOSED";
export type TicketPriority = "LOW" | "MEDIUM" | "HIGH";
export type Role = "REQUESTER" | "AGENT" | "ADMIN";

export type CurrentUser = {
  id: string;
  role: Role;
};

export type LoginInput = {
  email: string;
  password: string;
};

export type RegisterInput = {
  name: string;
  email: string;
  password: string;
};

export type LoginResponse = {
  accessToken: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: Role;
  };
};

export type Agent = {
  id: string;
  name: string;
};

export type UserSummary = {
  id: string;
  name: string;
  email: string;
};

export type Category = {
  id: string;
  name: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
  createdAt: string;
};

export type Ticket = {
  id: string;
  title: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  createdAt: string;
  updatedAt: string;
  category: { id: string; name: string };
  requester: UserSummary;
  assignee: UserSummary | null;
};

export type TicketInput = {
  title: string;
  description: string;
  categoryId: string;
  priority: TicketPriority;
};

export type TicketUpdate = {
  title?: string;
  description?: string;
  categoryId?: string;
  status?: TicketStatus;
  priority?: TicketPriority;
  assigneeId?: string | null;
};

export type Comment = {
  id: string;
  body: string;
  createdAt: string;
  author: {
    id: string;
    name: string;
    role: Role;
  };
};

export type TicketSortField =
  | "createdAt"
  | "updatedAt"
  | "priority"
  | "status"
  | "title";

export type SortOrder = "asc" | "desc";

export type TicketFilters = {
  status?: TicketStatus;
  priority?: TicketPriority;
  categoryId?: string;
  assigneeId?: string;
  search?: string;
  sortBy?: TicketSortField;
  order?: SortOrder;
  page?: number;
};

export type SearchParams = Record<string, string | string[] | undefined>;

export type Paginated<T> = {
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
};
