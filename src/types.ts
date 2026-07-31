export type JobStatus =
  | 'UPLOADED'
  | 'RECEIVED'
  | 'PRINTING'
  | 'COMPLETED'
  | 'EXPIRED'
  | 'DELETED'
  | 'CANCELLED';

export type ColorMode = 'color' | 'bw';
export type PrintSide = 'single' | 'double';
export type PageSize = 'A4' | 'A3' | 'Letter' | 'Legal';

export interface PrintShop {
  id: string;
  shop_name: string;
  owner_name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  shop_code: string;
  is_active: boolean;
  created_at: string;
}

export interface PrintJob {
  job_id: string;
  shop_id: string;
  shop_code: string;
  shop_name: string;
  file_path?: string;
  original_filename: string;
  file_size: number;
  file_type: string;
  copies: number;
  color_mode: ColorMode;
  print_side: PrintSide;
  page_size: PageSize;
  page_range: string;
  customer_notes?: string;
  status: JobStatus;
  created_at: string;
  updated_at: string;
  completed_at?: string | null;
  expires_at: string;
  deleted_at?: string | null;
  is_file_deleted: boolean;
}

export interface FileDeletionLog {
  id: string;
  job_id: string;
  shop_id: string;
  filename: string;
  deleted_at: string;
  deletion_reason: 'COMPLETED_BY_SHOP' | 'EXPIRED_AUTO_CLEANUP' | 'MANUAL_CANCEL';
  status: 'SUCCESS' | 'FAILED';
}

export interface ShopStats {
  pending_jobs: number;
  printing_jobs: number;
  completed_today: number;
  files_deleted: number;
}
