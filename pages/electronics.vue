<template>
  <div class="mt-6">
    <v-container>
      <h1 class="text-3xl md:text-4xl font-bold mb-8">ELECTRONICS</h1>
      
      <v-carousel
        v-if="chunkedProducts.length > 1"
        v-model="currentSlide"
        :show-arrows="true"
        hide-delimiters
        height="auto"
      >
        <v-carousel-item v-for="(chunk, i) in chunkedProducts" :key="i">
          <v-row>
            <v-col v-for="product in chunk" :key="product.id" cols="12" sm="6" md="3">
              <v-skeleton-loader v-if="loading" type="card" />
              <v-card v-else class="h-100 cursor-pointer product-card" @click="navigateToProduct(product.id)">
                <div class="position-relative">
                  <v-img :src="product.image" aspect-ratio="1" cover />
                  <div class="hover-icons">
                    <v-btn icon="mdi-cart" size="small" color="white" class="me-2" @click.stop="addToCart(product)" />
                    <v-btn icon="mdi-heart-outline" size="small" color="white" @click.stop />
                  </div>
                </div>
                <v-card-text>
                  <h3 class="text-subtitle-1 mb-2">{{ product.title.substring(0, 50) }}...</h3>
                  <div class="d-flex align-center">
                    <span class="text-h6 font-weight-bold">AED {{ product.price }}</span>
                  </div>
                </v-card-text>
              </v-card>
            </v-col>
          </v-row>
        </v-carousel-item>
      </v-carousel>

      <v-row v-else>
        <v-col v-for="product in electronicsProducts" :key="product.id" cols="12" sm="6" md="3">
          <v-skeleton-loader v-if="loading" type="card" />
          <v-card v-else class="h-100 cursor-pointer product-card" @click="navigateToProduct(product.id)">
            <div class="position-relative">
              <v-img :src="product.image" aspect-ratio="1" cover />
              <div class="hover-icons">
                <v-btn icon="mdi-cart" size="small" color="white" class="me-2" @click.stop="addToCart(product)" />
                <v-btn icon="mdi-heart-outline" size="small" color="white" @click.stop />
              </div>
            </div>
            <v-card-text>
              <h3 class="text-subtitle-1 mb-2">{{ product.title.substring(0, 50) }}...</h3>
              <div class="d-flex align-center">
                <span class="text-h6 font-weight-bold">AED {{ product.price }}</span>
              </div>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>

      <div v-if="chunkedProducts.length > 1" class="d-flex justify-center mt-6">
        <v-btn
          v-for="index in chunkedProducts.length"
          :key="index"
          :color="currentSlide === index - 1 ? 'black' : 'grey'"
          size="small"
          class="mx-1"
          style="min-width: 12px; width: 12px; height: 12px;"
          @click="currentSlide = index - 1"
        ></v-btn>
      </div>
    </v-container>
  </div>
</template>

<script setup>
import { useSpecialOfferStore } from '~/pages/specialOffer/specialoffer';
import { useCartsStore } from '~/pages/carts/cart';
import { useDisplay } from 'vuetify';

const store = useSpecialOfferStore();
const { specialOfferList } = storeToRefs(store);
const cartStore = useCartsStore();
const toast = useToast();
const loading = ref(true);
const currentSlide = ref(0);
const { xs, sm } = useDisplay();

const addToCart = (product) => {
  cartStore.addToCart(product);
  toast.success('Product added to cart!');
};

const slidesPerView = computed(() => xs.value ? 1 : sm.value ? 2 : 4);

const electronicsProducts = computed(() => 
  specialOfferList.value.filter(p => p.category === 'electronics')
);

const chunkedProducts = computed(() => {
  const chunks = [];
  for (let i = 0; i < electronicsProducts.value.length; i += slidesPerView.value) {
    chunks.push(electronicsProducts.value.slice(i, i + slidesPerView.value));
  }
  return chunks;
});

const navigateToProduct = (id) => navigateTo(`/specialOffer/${id}`);

onMounted(async () => {
  await store.GetAllSpecialOffer();
  loading.value = false;
});
useSEO({
  title: 'Electronics - Developer Test',
  description: 'Discover amazing deals on electronics. Shop now with up to 70% off!',
});
</script>

<style scoped>
.cursor-pointer:hover {
  transform: translateY(-2px);
  transition: transform 0.2s ease;
}

.product-card .hover-icons {
  position: absolute;
  top: 10px;
  right: 10px;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.product-card:hover .hover-icons {
  opacity: 1;
}
</style>
