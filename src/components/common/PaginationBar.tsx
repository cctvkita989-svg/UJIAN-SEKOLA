import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationBarProps {
  currentPage: number;
  totalItems: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
  itemLabel?: string;
  perPageOptions?: number[];
  onItemsPerPageChange?: (size: number) => void;
  compact?: boolean;
  className?: string;
}

function getPageNumbers(currentPage: number, totalPages: number): Array<number | 'ellipsis'> {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const pages: Array<number | 'ellipsis'> = [1];
  const left = Math.max(2, currentPage - 1);
  const right = Math.min(totalPages - 1, currentPage + 1);

  if (left > 2) {
    pages.push('ellipsis');
  }

  for (let p = left; p <= right; p += 1) {
    pages.push(p);
  }

  if (right < totalPages - 1) {
    pages.push('ellipsis');
  }

  pages.push(totalPages);
  return pages;
}

export const PaginationBar: React.FC<PaginationBarProps> = ({
  currentPage,
  totalItems,
  itemsPerPage,
  onPageChange,
  itemLabel = 'data',
  perPageOptions,
  onItemsPerPageChange,
  compact = false,
  className = '',
}) => {
  const safePerPage = Math.max(1, itemsPerPage);
  const totalPages = Math.max(1, Math.ceil(totalItems / safePerPage));
  const safeCurrentPage = Math.min(Math.max(1, currentPage), totalPages);
  const startIdx = totalItems === 0 ? 0 : (safeCurrentPage - 1) * safePerPage + 1;
  const endIdx = Math.min(totalItems, safeCurrentPage * safePerPage);
  const pageNumbers = getPageNumbers(safeCurrentPage, totalPages);

  if (totalItems === 0 && !perPageOptions) {
    return null;
  }

  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50/70 ${
        compact ? 'px-4 py-2.5 text-xs' : 'px-5 py-3.5 text-xs'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center gap-3 text-slate-600">
        <span className="font-medium whitespace-nowrap">
          Menampilkan{' '}
          <span className="font-semibold text-slate-900 font-mono tabular-nums">
            {startIdx}–{endIdx}
          </span>{' '}
          dari{' '}
          <span className="font-semibold text-slate-900 font-mono tabular-nums">
            {totalItems}
          </span>{' '}
          {itemLabel}
        </span>

        {perPageOptions && onItemsPerPageChange && (
          <label className="flex items-center gap-1.5 text-slate-500 whitespace-nowrap">
            <span>Per halaman:</span>
            <select
              value={safePerPage}
              onChange={(e) => {
                onItemsPerPageChange(Number(e.target.value));
                onPageChange(1);
              }}
              className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs font-semibold text-slate-700 outline-none focus:border-indigo-500"
            >
              {perPageOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center gap-1 flex-wrap">
          <button
            type="button"
            disabled={safeCurrentPage <= 1}
            onClick={() => onPageChange(safeCurrentPage - 1)}
            className={`inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white font-medium text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0 ${
              compact ? 'px-2 py-1 text-[11px]' : 'px-2.5 py-1.5 text-xs'
            }`}
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>Prev</span>
          </button>

          <div className="flex items-center gap-1">
            {pageNumbers.map((item, idx) =>
              item === 'ellipsis' ? (
                <span
                  key={`el-${idx}`}
                  className="px-1.5 text-slate-400 select-none font-mono"
                >
                  ...
                </span>
              ) : (
                <button
                  key={item}
                  type="button"
                  onClick={() => onPageChange(item)}
                  aria-current={item === safeCurrentPage ? 'page' : undefined}
                  className={`min-w-[28px] rounded-lg border font-mono tabular-nums font-semibold transition whitespace-nowrap shrink-0 ${
                    compact ? 'h-7 px-2 text-[11px]' : 'h-8 px-2.5 text-xs'
                  } ${
                    item === safeCurrentPage
                      ? 'border-indigo-600 bg-indigo-600 text-white shadow-xs'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {item}
                </button>
              )
            )}
          </div>

          <button
            type="button"
            disabled={safeCurrentPage >= totalPages}
            onClick={() => onPageChange(safeCurrentPage + 1)}
            className={`inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white font-medium text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0 ${
              compact ? 'px-2 py-1 text-[11px]' : 'px-2.5 py-1.5 text-xs'
            }`}
          >
            <span>Next</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};
