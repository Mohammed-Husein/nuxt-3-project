<template>
    <div class="mt-6">
        <v-container>
            <h1 class="text-3xl md:text-4xl font-bold mb-8">NEW ARRIVALS</h1>
            
            <div class="position-relative">


                <!-- Cards Container -->
                <div class="overflow-hidden">
                    <div 
                        class="d-flex transition-transform" 
                        :style="{ transform: `translateX(-${(currentSlide * cardWidth)}%)` }"
                    >
                        <v-col 
                            v-for="offer in specialOfferList" 
                            :key="offer.id"
                            cols="12"
                            sm="6"
                            md="3"
                            class="flex-shrink-0"
                        >
                            <!-- Loading Skeleton -->
                            <v-skeleton-loader
                                v-if="loading"
                                type="card"
                                class="mx-auto"
                            ></v-skeleton-loader>
                            
                            <!-- Product Card -->
                            <v-card 
                                v-else 
                                class="h-100 cursor-pointer" 
                                @click="navigateToProduct(offer.id)"
                            >
                                <v-img
                                    :src="offer.image"
                                    aspect-ratio="1"
                                    cover
                                ></v-img>
                                
                                <v-card-text>
                                    <h3 class="text-subtitle-1 mb-2">{{ offer.title.substring(0, 50) }}...</h3>
                                    <div class="d-flex align-center">
                                        <span class="text-h6 font-weight-bold">AED{{ offer.price }}</span>
                                    </div>
                                </v-card-text>
                            </v-card>
                        </v-col>
                    </div>
                </div>

                <!-- Pagination Dots -->
                <div class="d-flex justify-center mt-6">
                    <v-btn
                        v-for="index in Math.ceil(specialOfferList.length / cardsPerView)"
                        :key="index"
                        :color="Math.floor(currentSlide / cardsPerView) === index - 1 ? 'black' : 'grey'"
                        size="small"
                        class="mx-1"
                        style="min-width: 12px; width: 12px; height: 12px;"
                        @click="currentSlide = (index - 1) * cardsPerView"
                    ></v-btn>
                </div>
            </div>
        </v-container>
    </div>
</template>

<script setup>
import { useSpecialOfferStore } from '~/pages/specialOffer/specialoffer';

const store = useSpecialOfferStore();
const { specialOfferList } = storeToRefs(store);

const loading = ref(true);
const currentSlide = ref(0);

// عدد الكروت المعروضة حسب حجم الشاشة
const cardsPerView = computed(() => {
    if (process.client) {
        if (window.innerWidth < 600) return 1; // xs - cols="12"
        if (window.innerWidth < 960) return 2; // sm - sm="6"
        return 4; // md+ - md="3"
    }
    return 4;
});

// عرض كل كارد كنسبة مئوية
const cardWidth = computed(() => 100 / cardsPerView.value);

const nextSlide = () => {
    if (currentSlide.value < specialOfferList.value.length - cardsPerView.value) {
        currentSlide.value++;
    }
};

const prevSlide = () => {
    if (currentSlide.value > 0) {
        currentSlide.value--;
    }
};

const navigateToProduct = (id) => {
    navigateTo(`/specialOffer/${id}`);
};

// تحديث العرض عند تغيير حجم الشاشة
if (process.client) {
    window.addEventListener('resize', () => {
        // إعادة تعيين الموضع إذا تجاوز الحد المسموح
        nextTick(() => {
            if (currentSlide.value > specialOfferList.value.length - cardsPerView.value) {
                currentSlide.value = Math.max(0, specialOfferList.value.length - cardsPerView.value);
            }
        });
    });
}

onMounted(async () => {
    await store.GetAllSpecialOffer();
    loading.value = false;
});
</script>

<style scoped>
.transition-transform {
    transition: transform 0.3s ease;
}

.cursor-pointer {
    cursor: pointer;
}

.cursor-pointer:hover {
    transform: translateY(-2px);
    transition: transform 0.2s ease;
}

@media (max-width: 599px) {
    .v-col {
        padding: 8px;
    }
}
</style>