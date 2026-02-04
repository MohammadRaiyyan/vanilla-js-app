import { getProductById } from "./Menu.js";

export async function addToCart(id) {
  const product = await getProductById(id);
  const results = app.store.cart.filter((item) => item.product.id == id);
  if (results.length === 1) {
    app.store.cart = app.store.cart.map((item) => {
      if (item.product.id == id) {
        return {
          ...item,
          quantity: item.quantity + 1,
        };
      }
      return item;
    });
  } else {
    app.store.cart = [...app.store.cart, { product, quantity: 1 }];
  }
}
export async function removeFromCart(id) {
  console.log("Running on remove click");
  app.store.cart = app.store.cart.filter((item) => item.product.id != id);
}
