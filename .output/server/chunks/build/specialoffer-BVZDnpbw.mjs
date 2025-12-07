import { PRODUCT_API } from './endpoint-bI9U9iI6.mjs';
import { ref } from 'vue';
import { defineStore } from 'pinia';
import { a as useApi } from './useApi-C1L-jVfD.mjs';
import 'axios';
import 'jwt-decode';
import './server.mjs';
import '../_/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'vue/server-renderer';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'vue-router';
import 'vue-sonner';
import 'sweetalert2';
import 'object-to-formdata';

const usePagination = (pageSize = 8, pageIndex = 1, totalCount = 1) => {
  const pagination = ref({
    totalCount,
    pageIndex,
    pageSize,
    get totalPages() {
      return Math.ceil(this.totalCount / this.pageSize);
    }
  });
  const paginate = (array) => {
    pagination.value.totalCount = array.length;
    return array.slice(
      (pagination.value.pageIndex - 1) * pagination.value.pageSize,
      pagination.value.pageIndex * pagination.value.pageSize
    );
  };
  return { pagination, paginate };
};
const useSpecialOfferStore = defineStore("special-offer", () => {
  const { GET } = useApi();
  const createPagination = (page) => {
    const { pagination } = usePagination(page || 8);
    return pagination;
  };
  const specialOfferList = ref([]);
  const offerDetails = ref([]);
  const GetAllSpecialOffer = async () => {
    try {
      const res = await GET(PRODUCT_API.getAll);
      specialOfferList.value = res.data;
      return res;
    } catch (err) {
      console.log(err, "error on get ");
    }
  };
  const GetDetailsSpecialOffer = async (id) => {
    try {
      const res = await GET(`${PRODUCT_API.getAll}/${id}`);
      offerDetails.value = res.data;
      return res;
    } catch (err) {
      console.log(err, "error on get ");
    }
  };
  return {
    GetAllSpecialOffer,
    specialOfferList,
    createPagination,
    GetDetailsSpecialOffer,
    offerDetails
  };
});

export { useSpecialOfferStore };
//# sourceMappingURL=specialoffer-BVZDnpbw.mjs.map
