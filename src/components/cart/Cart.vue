<template>
  <div class="cart">
    <h2>Your Cart ({{ cart.length }})</h2>

    <!-- حالة الكارت الفاضي -->
    <div v-if="cart.length === 0" class="empty-cart">
        <!-- <img src="vue-project\src\assets\images\illustration-empty-cart.svg" alt="Empty Cart" /> -->
        <img :src="emptycake" alt="Empty Cart" />
        <p>Your added items will appear here</p>
    </div>

    <!-- حالة الكارت الممتلئ -->
    <div v-else>
      <ul>
        <li v-for="item in cart" :key="item.id">
          <div class="item-info">
            <span>{{ item.name }}</span>
            <div class="controls">
              <button @click="$emit('update-qty', { id: item.id, qty: item.qty - 1 })">-</button>
              <span>{{ item.qty }}</span>
              <button @click="$emit('update-qty', { id: item.id, qty: item.qty + 1 })">+</button>
            </div>
          </div>
          <span class="price">\${{ (item.price * item.qty).toFixed(2) }}</span>
          <button class="remove" @click="$emit('remove-item', item.id)">X</button>
        </li>
      </ul>

      <div class="total">
        <strong>Order Total:</strong> \${{ total.toFixed(2) }}
      </div>

      <button class="confirm">Confirm Order</button>
    </div>
  </div>
</template>

<script setup>
import emptycake from "@/assets/images/illustration-empty-cart.svg"
defineProps(["cart", "total"]);
defineEmits(["remove-item", "update-qty"]);
</script>

<style>
.cart {
    width: 100%;
    padding: 15px;
    background: #fff;
    border-radius: 10px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}


.cart ul {
    list-style: none;
    padding: 0;
}

.cart li {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10px;
}

.item-info {
  flex: 1;
}

.controls {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.controls button {
  width: 25px;
  height: 25px;
  border: none;
  background: #ddd;
  cursor: pointer;
  border-radius: 5px;
}

.price {
  margin: 0 10px;
}

.remove {
  background: red;
  color: #fff;
  border: none;
  padding: 2px 6px;
  border-radius: 5px;
  cursor: pointer;
}
</style>
