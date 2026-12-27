import { Component } from "./Component.js";

export class DeliveryView extends Component {
  #onChange;
  #getDeliveryMethod;

  constructor(onChange = () => {}, getDeliveryMethod = () => "pickup") {
    super();

    this.#onChange = onChange;
    this.#getDeliveryMethod = getDeliveryMethod;
  }

  onMount(root, signal) {
    const method = this.#getDeliveryMethod();

    root.innerHTML = `
      <form>
        <fieldset>
          <legend>Способ доставки</legend>

          <label>
            <input type="radio" name="delivery" value="pickup"
              ${method === "pickup" ? "checked" : ""} />
            Самовывоз
          </label>

          <label>
            <input type="radio" name="delivery" value="courier"
              ${method === "courier" ? "checked" : ""} />
            Курьер
          </label>
        </fieldset>
      </form>
    `;

    root.addEventListener("change", this.#handleChange, { signal });
  }

  #handleChange = (event) => {
    const input = event.target;

    if (
      !input.matches('input[type="radio"][name="delivery"]') ||
      !input.checked
    ) {
      return;
    }

    this.#onChange(input.value);
  };
}
