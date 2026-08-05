type ShopPaginationProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

export function ShopPagination({
  currentPage,
  totalPages,
  onPageChange,
}: ShopPaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);
  const canGoNext = currentPage < totalPages;

  return (
    <div className="mt-10 flex flex-wrap justify-center gap-5">
      {pages.map((page) => (
        <button
          className={
            page === currentPage
              ? "grid h-[60px] min-w-[60px] place-items-center rounded-[10px] bg-[#b88e2f] px-6 text-xl text-white"
              : "grid h-[60px] min-w-[60px] place-items-center rounded-[10px] bg-[#f9f1e7] px-6 text-xl text-black"
          }
          key={page}
          onClick={() => onPageChange(page)}
          type="button"
        >
          {page}
        </button>
      ))}

      <button
        className="grid h-[60px] place-items-center rounded-[10px] bg-[#f9f1e7] px-7 text-xl text-black disabled:cursor-not-allowed disabled:opacity-40"
        disabled={!canGoNext}
        onClick={() => onPageChange(Math.min(currentPage + 1, totalPages))}
        type="button"
      >
        Next
      </button>
    </div>
  );
}
