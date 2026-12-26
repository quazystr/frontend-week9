import { Component } from "./Component.js";

export class DeliveryView extends Component {
  #onChange;

  constructor(onChange = () => {}) {
    super();

    this.#onChange = onChange;
  }

  onMount(root, signal) {
    root.innerHTML = `
      <form>
        <fieldset>
          <legend>Способ доставки</legend>

          <label>
            <input type="radio" name="delivery" value="pickup" checked />
            Самовывоз
          </label>

          <label>
            <input type="radio" name="delivery" value="courier" />
            Курьер
          </label>
        </fieldset>
      </form>
    `;

    root.addEventListener("change", this.#handleChange, { signal });
  }

  #handleChange = (event) => {
    const input = event.target;

    // Проверяем, что изменился нужный переключатель
    if (
      !input.matches('input[type="radio"][name="delivery"]') ||
      !input.checked
    ) {
      return;
    }

    // Передаём выбранный способ доставки наружу
    this.#onChange(input.value);
  };
}
