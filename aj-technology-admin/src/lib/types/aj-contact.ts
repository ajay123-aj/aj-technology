export interface AjContact {
  _id: string;
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
  pageUrl?: string;
  ip?: string;
  userAgent?: string;
  extra?: Record<string, unknown>;
  createdAt?: string;
  updatedAt?: string;
}

export interface AjContactsPagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface AjContactsListResponse {
  data: AjContact[];
  pagination: AjContactsPagination;
}
