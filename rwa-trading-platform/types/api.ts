/**
 * API response envelope types.
 * Every API call returns one of these shapes.
 * Principle 2: Trust is the product — typed errors prevent silent failures.
 */

export interface ApiSuccess<T> {
  ok:   true;
  data: T;
  meta?: {
    page?:       number;
    pageSize?:   number;
    total?:      number;
    hasMore?:    boolean;
    updatedAt?:  number;
  };
}

export interface ApiError {
  ok:      false;
  code:    string;   // machine-readable: "INSUFFICIENT_FUNDS", "KYC_REQUIRED"
  message: string;   // human-readable
  field?:  string;   // for validation errors
}

export type ApiResponse<T> = ApiSuccess<T> | ApiError;

export interface PaginationParams {
  page:     number;
  pageSize: number;
}
