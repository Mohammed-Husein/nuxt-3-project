import { GetAllProducts } from "./api/dto";
import { PRODUCT_API } from "./api/endpoint";


export const useSpecialOfferStore = defineStore("special-offer", () => {
  const { GET } = useApi();
  const createPagination = (page?: number) => {
    const { pagination } = usePagination(page || 8);
    return pagination;
  };

  const specialOfferList = ref<GetAllProducts[]>([]);
  const offerDetails = ref([])

  // Get All Special Offer
    const GetAllSpecialOffer = async () => {
  
      try {
        const res = await GET<GetAllProducts>(PRODUCT_API.getAll);
        specialOfferList.value = res.data as any;
        return res;
      } catch (err) {
        console.log(err, "error on get ");
      }
    };
    const GetDetailsSpecialOffer = async (id:any) => {
      try {
        const res = await GET<GetAllProducts>(`${PRODUCT_API.getAll}/${id}`);
        offerDetails.value = res.data as any;
        return res;
      } catch (err) {
        console.log(err, "error on get ");
      }
    };

    return{
        GetAllSpecialOffer,
        specialOfferList,
        createPagination,
        GetDetailsSpecialOffer,
        offerDetails
    }

})