import { ref, computed } from 'vue';
import { defineStore } from 'pinia';

const useCartsStore = defineStore("carts", () => {
  const cartList = ref([]);
  const cartCount = computed(() => cartList.value.length);
  const totalPrice = computed(
    () => cartList.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
  );
  const addToCart = (product) => {
    const existingItem = cartList.value.find((item) => item.productId === product.id);
    if (existingItem) {
      existingItem.quantity++;
    } else {
      cartList.value.push({
        id: Date.now(),
        productId: product.id,
        title: product.title,
        image: product.image,
        price: product.price,
        category: product.category,
        quantity: 1
      });
    }
  };
  const updateQuantity = (productId, quantity) => {
    const item = cartList.value.find((item2) => item2.productId === productId);
    if (item && quantity > 0) {
      item.quantity = quantity;
    }
  };
  const removeFromCart = (productId) => {
    const index = cartList.value.findIndex((item) => item.productId === productId);
    if (index > -1) {
      cartList.value.splice(index, 1);
    }
  };
  const clearCart = () => {
    cartList.value = [];
  };
  return {
    cartList,
    cartCount,
    totalPrice,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart
  };
});

export { useCartsStore };
//# sourceMappingURL=cart-CG24D08U.mjs.map
