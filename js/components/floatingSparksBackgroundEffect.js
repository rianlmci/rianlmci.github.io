import { resizeObserver } from "../utils/utils.js";

/**
 * @param min minimum number
 * @param max maximum number
 * @author MDN
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/random#getting_a_random_integer_between_two_values_inclusive}
 * @returns random integer between `min` and `max`, inclusive
 */
function getRandomIntInclusive(min, max) {
  const minCeil = Math.ceil(min);
  const maxFloor = Math.floor(max);
  return Math.floor(Math.random() * (maxFloor - minCeil + 1)) + minCeil;
}

/**
 * creates a floating spark on the designated background element.
 * @author Learning Axis, modified by rianlmci
 * @see {@link https://learning-axis.com/snippets/6863/}
 * @param container the container element for the sparks
 */
export function createSingleSpark(container, isInitialSpark) {
  const spark = document.createElement("div");
  spark.classList.add("spark");
  spark.style.left = `${Math.random() * 100}%`;
  const sparkSize = getRandomIntInclusive(50, 70) / 100;
  spark.style.width = `${sparkSize}rem`;
  spark.style.height = `${sparkSize}rem`;
  spark.style.animationDuration = `${getRandomIntInclusive(10, 15)}s`;
  spark.style.animationDelay = isInitialSpark
    ? `${getRandomIntInclusive(1, 3)}s`
    : `${0}s`;
  container.appendChild(spark);
  spark.addEventListener("animationend", () => {
    spark.remove();
    createSingleSpark(container, false);
  });
}

/**
 * creates floating sparks on the designated background element.
 * @author Learning Axis, modified by rianlmci
 * @see {@link https://learning-axis.com/snippets/6863/}
 * @param container the container element for the sparks
 */
export function createAllSparks(container) {
  const sparkCount = 25;
  for (let i = 0; i < sparkCount; i++) {
    createSingleSpark(container, true);
  }
}

const innerHTML = /*html*/ `
`;

export class floatingSparksBackgroundEffect extends HTMLElement {
  constructor() {
    super();
    this.innerHTML = innerHTML;
  }

  /**
   * Event that fires when this element is added to the document
   */
  connectedCallback() /* do this when this element is added to the document */ {
    resizeObserver.observe(this);
    this.style.setProperty("--container-height", `${this.clientHeight}px`);
    createAllSparks(this);
  }

  /**
   * Event that fires when this element is removed from the document
   */
  disconnectedCallback() {
    resizeObserver.unobserve(this);
  }
}
