import { Pagination as HeroUIPagination } from "@heroui/react";

export default function Pagination({ currentPage, totalPages, onPageChange, totalItems, itemsPerPage = 12 }) {
  if (!totalPages || totalPages <= 1) return null;

  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems || currentPage * itemsPerPage);

  return (
    <div className="flex flex-col items-center gap-4 mt-12">
      {totalItems && (
        <span className="text-[var(--text-on-light-muted)] text-sm">
          Showing <span className="text-[var(--text-on-light)]">{startItem}-{endItem}</span> of <span className="text-[var(--text-on-light)]">{totalItems}</span> products
        </span>
      )}
      
      <HeroUIPagination
        isCompact
        showControls
        color="danger"
        page={currentPage}
        total={totalPages}
        onChange={onPageChange}
        classNames={{
          wrapper: "gap-2",
          item: "w-10 h-10 text-[var(--text-on-light-muted)] bg-transparent hover:bg-[rgba(183,146,87,0.1)] rounded-full",
          cursor: "bg-[var(--accent-primary)] text-black font-bold shadow-lg shadow-[rgba(183,146,87,0.35)]",
          prev: "bg-transparent text-[var(--text-on-light-muted)] hover:bg-[rgba(183,146,87,0.12)] rounded-full",
          next: "bg-transparent text-[var(--text-on-light-muted)] hover:bg-[rgba(183,146,87,0.12)] rounded-full"
        }}
      />
    </div>
  );
}
