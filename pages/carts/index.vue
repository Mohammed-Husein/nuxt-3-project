<template>
  <div class="mt-6">
    <v-container>
      <div class="d-flex align-center  justify-space-between mb-5">
      <h1 class="text-3xl md:text-4xl font-bold mb-8">Shopping Cart</h1>
         <v-btn icon   color="black"
            variant="outlined" @click="$router.back()">
        <v-icon>mdi-play-circle-outline</v-icon>
      </v-btn>
       </div>
      <v-row v-if="cartList.length > 0">
        <!-- Cart Items -->
        <v-col cols="12" md="8">
          <v-card v-for="item in cartList" :key="item.id" class="mb-4">
            <v-card-text>
              <v-row align="center">
                <v-col cols="3" sm="2">
                  <v-img :src="item.image" aspect-ratio="1" cover />
                </v-col>
                
                <v-col cols="9" sm="4">
                  <h3 class="text-subtitle-1 font-weight-bold mb-1">{{ item.title }}</h3>
                  <v-chip size="small" variant="outlined">{{ item.category }}</v-chip>
                </v-col>

                <v-col cols="6" sm="3">
                  <div class="d-flex align-center gap-2">
                    <v-btn
                      icon="mdi-minus"
                      size="small"
                      variant="outlined"
                      @click="updateQuantity(item.productId, item.quantity - 1)"
                      :disabled="item.quantity <= 1"
                    />
                    <span class="text-h6 mx-2">{{ item.quantity }}</span>
                    <v-btn
                      icon="mdi-plus"
                      size="small"
                      variant="outlined"
                      @click="updateQuantity(item.productId, item.quantity + 1)"
                    />
                  </div>
                </v-col>

                <v-col cols="4" sm="2">
                  <div class="text-h6 font-weight-bold">AED {{ (item.price * item.quantity).toFixed(2) }}</div>
                </v-col>

                <v-col cols="2" sm="1">
                  <v-btn
                    icon="mdi-delete"
                    color="error"
                    variant="text"
                    @click="removeFromCart(item.productId)"
                  />
                </v-col>
              </v-row>
            </v-card-text>
          </v-card>
        </v-col>

        <!-- Order Summary -->
        <v-col cols="12" md="4">
          <v-card class="sticky-top">
            <v-card-title class="text-h5 font-weight-bold">Order Summary</v-card-title>
            <v-card-text>
              <div class="d-flex justify-space-between mb-2">
                <span>Items ({{ cartCount }})</span>
                <span>AED {{ totalPrice.toFixed(2) }}</span>
              </div>
              <v-divider class="my-4" />
              <div class="d-flex justify-space-between text-h6 font-weight-bold mb-4">
                <span>Total</span>
                <span>AED {{ totalPrice.toFixed(2) }}</span>
              </div>
              <v-btn color="black" size="large" block class="mb-2">
                Checkout
              </v-btn>
              <v-btn variant="outlined" size="large" block @click="clearCart">
                Clear Cart
              </v-btn>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>

      <!-- Empty Cart -->
      <v-row v-else>
        <v-col cols="12" class="text-center py-16">
          <v-icon size="100" color="grey-lighten-1">mdi-cart-outline</v-icon>
          <h2 class="text-h4 mt-4 mb-2">Your cart is empty</h2>
          <p class="text-grey mb-6">Add some products to get started</p>
          <v-btn color="black" size="large" to="/">Continue Shopping</v-btn>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script setup>
import { useCartsStore } from './cart';
import { useSEO } from '~/composables/useSEO';

const cartStore = useCartsStore();
const { cartList, cartCount, totalPrice } = storeToRefs(cartStore);
const { updateQuantity, removeFromCart, clearCart } = cartStore;
useSEO({
  title: 'Carts - Developer Test',
  description: 'Discover amazing deals on electronics, jewelry, and fashion. Shop now with up to 70% off!',
});
</script>

<style scoped>
.sticky-top {
  position: sticky;
  top: 100px;
}
</style>
