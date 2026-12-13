export type AdminRole = "admin" | "super_admin";

export interface Admin {
  _id: string;
  name?: string;
  email: string;
  mobile: string;
  role: AdminRole;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
