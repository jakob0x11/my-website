class BlankLink extends HTMLElement {
  #link;

  constructor() {
    super();
  }

  connectedCallback() {
    if (this.#link) return;

    this.#link = document.createElement("a");
    // The only reason this custom element exists..
    this.#link.setAttribute("target", "_blank");
    this.appendChild(this.#link);
    this.update();
  }

  update() {
    if (!this.#link) return;

    if (this.getAttribute("href") && this.getAttribute("text")) {
      this.#link.setAttribute("href", this.getAttribute("href"));
      this.#link.innerText = this.getAttribute("text");
    }
  }

  static get observedAttributes() {
    return ["href", "text"];
  }

  attributeChangedCallback() {
    this.update();
  }

  set href(value) {
    if (this.getAttribute("href") !== value) {
      this.setAttribute("href", href);
    }
  }

  get href() {
    return this.getAttribute("href");
  }

  set text(value) {
    if (this.getAttribute("text") !== value) {
      this.setAttribute("text", value);
    }
  }

  get text() {
    return this.getAttribtue("text");
  }
}

export const registerBlankLinkComponent = () =>
  customElements.define("x-blank-link", BlankLink);
