<template>
    <div class="mt-6">
        <v-container>
            <h1 class="text-3xl md:text-4xl font-bold mb-8">SPECIAL OFFERS</h1>
            
            <v-carousel
                v-model="currentSlide"
                :show-arrows="specialOfferList.length > slidesPerView"
                hide-delimiters
                height="auto"
            >
                <v-carousel-item v-for="(chunk, i) in chunkedOffers" :key="i">
                    <v-row>
                        <v-col v-for="offer in chunk" :key="offer.id" cols="12" sm="6" md="3">
                            <v-skeleton-loader v-if="loading" type="card" />
                            
                            <v-card v-else class="h-100 cursor-pointer product-card" @click="navigateToProduct(offer.id)">
                                <div class="position-relative">
                                    <v-img :src="offer.image" aspect-ratio="1" cover />
                                    <div class="hover-icons">
                                        <v-btn
                                            icon="mdi-cart"
                                            size="small"
                                            color="white"
                                            class="me-2"
                                            @click.stop="addToCart(offer)"
                                        />
                                        <v-btn
                                            icon="mdi-heart-outline"
                                            size="small"
                                            color="white"
                                            @click.stop
                                        />
                                    </div>
                                </div>
                                <v-card-text>
                                    <h3 class="text-subtitle-1 mb-2">{{ offer.title.substring(0, 50) }}...</h3>
                                    <div class="d-flex align-center">
                                        <span class="text-decoration-line-through text-grey me-2">AED {{ (offer.price * 1.2).toFixed(2) }}</span>
                                        <span class="text-h6 font-weight-bold">{{ offer.price }}</span>
                                    </div>
                                </v-card-text>
                            </v-card>
                        </v-col>
                    </v-row>
                </v-carousel-item>
            </v-carousel>
            
            <!-- Pagination Dots -->
            <div class="d-none d-md-flex justify-center mt-6">
                <v-btn
                    v-for="index in chunkedOffers.length"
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
import { useApi } from '~/composables/useApi';
import { useToast } from '~/composables/useToast';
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

const chunkedOffers = computed(() => {
    const chunks = [];
    for (let i = 0; i < specialOfferList.value.length; i += slidesPerView.value) {
        chunks.push(specialOfferList.value.slice(i, i + slidesPerView.value));
    }
    return chunks;
});

const navigateToProduct = (id) => navigateTo(`/specialOffer/${id}`);

onMounted(async () => {
    await store.GetAllSpecialOffer();
    loading.value = false;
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