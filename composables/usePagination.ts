import { ref } from "vue";

export interface Pagination {
  pageSize: number;
  pageIndex: number;
  totalPages?: number;
  totalCount?: number;
}
export const usePagination = (pageSize = 8, pageIndex = 1, totalCount = 1) => {
  const pagination = ref<Pagination>({
    totalCount,
    pageIndex,
    pageSize,
    get totalPages() {
      return Math.ceil(this.totalCount / this.pageSize);
    },
  });

  const paginate = <T>(array: T[]): T[] => {
    pagination.value.totalCount = array.length;

    return array.slice(
      (pagination.value.pageIndex - 1) * pagination.value.pageSize,
      pagination.value.pageIndex * pagination.value.pageSize
    );
  };

  return { pagination, paginate };
};
