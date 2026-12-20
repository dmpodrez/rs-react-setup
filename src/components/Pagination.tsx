interface PaginationProps {
  page: number;
  totalPages: number;
  isLoading: boolean;
  onPageChange: (page: number) => void;
}

export function Pagination({ page, totalPages, isLoading, onPageChange }: PaginationProps) {
  return (
    <div className="pagination">
      <button disabled={page <= 1 || isLoading} onClick={() => onPageChange(page - 1)}>
        Previous
      </button>

      <span>
        {page} / {totalPages}
      </span>

      <button disabled={page >= totalPages || isLoading} onClick={() => onPageChange(page + 1)}>
        Next
      </button>
    </div>
  );
}
