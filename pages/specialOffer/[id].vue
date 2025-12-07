<template>
  <div class="mt-6">
    <v-container>
      <!-- Loading State -->
      <div v-if="loading" class="d-flex flex-column justify-center align-center" style="min-height: 400px;">
        <v-progress-circular indeterminate color="primary" size="64" />
        <p class="text-h6 mt-4 text-primary">Loading...</p>
      </div>

      <v-row v-else-if="offerDetails">
        <!-- Product Image -->
        <v-col cols="12" md="6">
          <v-card class="pa-4">
            <v-img :src="offerDetails.image" aspect-ratio="1" contain />
          </v-card>
        </v-col>

        <!-- Product Details -->
        <v-col cols="12" md="6">
          <h1 class="text-3xl font-bold mb-4">{{ offerDetails.title }}</h1>
          
          <!-- Rating -->
          <div class="d-flex align-center mb-4" v-if="offerDetails.rating">
            <v-rating
              :model-value="offerDetails.rating.rate"
              color="amber"
              density="compact"
              half-increments
              readonly
              size="small"
            />
            <span class="text-grey ms-2">({{ offerDetails.rating.count }} reviews)</span>
          </div>

          <!-- Price -->
          <div class="mb-6">
            <span class="text-4xl font-bold">AED {{ offerDetails.price }}</span>
          </div>

          <!-- Description -->
          <div class="mb-6">
            <h3 class="text-lg font-semibold mb-2">Description</h3>
            <p class="text-grey-darken-1">{{ offerDetails.description }}</p>
          </div>

          <!-- Category -->
          <div class="mb-6">
            <v-chip color="primary" variant="outlined">
              {{ offerDetails.category }}
            </v-chip>
          </div>

          <!-- Action Buttons -->
          <div class="d-flex gap-3">
            <v-btn
              color="black"
              size="large"
              prepend-icon="mdi-cart"
              class="flex-grow-1"
              @click="handleAddToCart"
            >
              Add to Cart
            </v-btn>
            
            <v-btn
              color="grey-lighten-2"
              size="large"
              icon="mdi-share-variant"
            >
            </v-btn>
          </div>
        </v-col>
      </v-row>

      <!-- Loading State -->
      <v-row v-else>
        <v-col cols="12" md="6">
          <v-skeleton-loader type="image" />
        </v-col>
        <v-col cols="12" md="6">
          <v-skeleton-loader type="article" />
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script setup>
import { useSpecialOfferStore } from './specialoffer';
import { useCartsStore } from '../carts/cart';
import { useSEO } from '~/composables/useSEO';
import { useToast } from '~/composables/useToast';

const route = useRoute();
const id = route.params.id;
const store = useSpecialOfferStore();
const { offerDetails } = storeToRefs(store);

const cartStore = useCartsStore();
const toast = useToast();
const loading = ref(true);

const handleAddToCart = () => {
  cartStore.addToCart(offerDetails.value);
  toast.success('Product added to cart!');
};
useSEO({
  title: `${offerDetails.value.title} - Special Offer`,
  description: 'Discover amazing deals on electronics, jewelry, and fashion. Shop now with up to 70% off!',
});
onMounted(async () => {
  await store.GetDetailsSpecialOffer(id);
  loading.value = false;
});
</script>