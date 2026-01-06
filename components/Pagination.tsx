'use client';
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import { buildPageNumbers, cn, ELLIPSIS } from '@/lib/utils';
import { defaultPagination } from '@/types';
import { useRouter } from 'next/navigation';

export function PaginationDemo({
  currentPage,
  totalPages,
  hasMorePages,
  route = '/coins',
}: defaultPagination) {
  const router = useRouter();
  const handlePagechange = (page: number) => {
    router.push(`${route}?page=${page}`);
  };
  const pagenumbers = buildPageNumbers(currentPage, totalPages);
  const islastPage = !hasMorePages || currentPage === totalPages;
  return (
    <Pagination id="coins-pagination">
      <PaginationContent className="pagination-content">
        <PaginationItem className="pagination-control prev">
          <PaginationPrevious
            onClick={() => currentPage > 1 && handlePagechange(currentPage - 1)}
            className={
              currentPage === 1 ? 'control-disabled' : 'control-button'
            }
          />
        </PaginationItem>
        <div className="pagination-pages">
          {pagenumbers.map((page, index) => (
            <PaginationItem key={index}>
              {page === ELLIPSIS ? (
                <span className="ellipsis">......</span>
              ) : (
                <PaginationLink
                  className={cn('page-link', {
                    'page-link-active': page === currentPage,
                  })}
                  onClick={() => handlePagechange(page)}
                  href="#"
                >
                  {page}
                </PaginationLink>
              )}
            </PaginationItem>
          ))}
        </div>

        <PaginationItem className="pagination-control next">
          <PaginationNext
            onClick={() => !islastPage && handlePagechange(currentPage + 1)}
            className={islastPage ? 'control-disabled' : 'control-button'}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
