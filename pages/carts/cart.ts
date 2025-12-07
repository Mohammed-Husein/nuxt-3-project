import type { cartDto } from "./api/dto";

export const useCartsStore = defineStore("carts", () => {
  const cartList = ref<cartDto[]>([]);

  // Load from localStorage on init
  if (process.client) {
    const saved = localStorage.getItem('cart');
    if (saved) {
      cartList.value = JSON.parse(saved);
    }
  }

  const cartCount = computed(() => cartList.value.length);

  const totalPrice = computed(() => 
    cartList.value.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  );

  const saveToLocalStorage = () => {
    if (process.client) {
      localStorage.setItem('cart', JSON.stringify(cartList.value));
    }
  };

  const addToCart = (product: any) => {
    const existingItem = cartList.value.find(item => item.productId === product.id);
    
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
    saveToLocalStorage();
  };

  const updateQuantity = (productId: number, quantity: number) => {
    const item = cartList.value.find(item => item.productId === productId);
    if (item && quantity > 0) {
      item.quantity = quantity;
      saveToLocalStorage();
    }
  };

  const removeFromCart = (productId: number) => {
    const index = cartList.value.findIndex(item => item.productId === productId);
    if (index > -1) {
      cartList.value.splice(index, 1);
      saveToLocalStorage();
    }
  };

  const clearCart = () => {
    cartList.value = [];
    saveToLocalStorage();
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
})