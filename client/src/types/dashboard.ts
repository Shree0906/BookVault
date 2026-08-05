export interface DashboardStats {
  totalBooks: number;
  completedBooks: number;
  readingBooks: number;
  wantToReadBooks: number;
}

export interface DashboardResponse {
  success: boolean;
  data: DashboardStats;
}