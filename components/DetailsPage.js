import { getProductById } from "../services/Menu.js";
import { addToCart } from "../services/Order.js";

export class DetailsPage extends HTMLElement {
  constructor() {
    super();
    this.root = this.attachShadow({ mode: "open" });
    const styles = document.createElement("style");
    this.root.appendChild(styles);

    const templete = document.getElementById("details-page-template");
    const content = templete.content.cloneNode(true);
    this.root.appendChild(content);

    async function loadCSS() {
      const response = await fetch("/components/DetailsPage.css");
      const text = await response.text();
      styles.textContent = text;
    }
    loadCSS();
  }
  connectedCallback() {
    this.render();
  }
  async render() {
    if (this.dataset.id) {
      this.product = await getProductById(this.dataset.id);
      this.root.querySelector("h2").textContent = this.product.name;
      this.root.querySelector("img").src = `/data/images/${this.product.image}`;
      this.root.querySelector(".description").textContent =
        this.product.description;
      this.root.querySelector(".price").textContent =
        `${this.product.price.toFixed(2)}`;
      this.root.querySelector("button").addEventListener("click", (event) => {
        addToCart(this.product.id);
        app.router.go("/order");
      });
    } else {
      alert("Product not found!");
    }
  }
}

customElements.define("details-page", DetailsPage);
