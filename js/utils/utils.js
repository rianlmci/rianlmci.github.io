import { customFooterAddress } from "../components/customFooterAddress.js";
import { customNav } from "../components/customNav.js";
import { toTopButtonContainer } from "../components/toTopButtonContainer.js";
import { mainBackground } from "../components/mainBackground.js";
import { mainBackgroundOverlay } from "../components/mainBackgroundOverlay.js";
import { floatingSparksBackgroundEffect } from "../components/floatingSparksBackgroundEffect.js";
export const scrollOptions = {
  behavior: "smooth",
  block: "start",
  inline: "center",
};
export const resizeObserver = new ResizeObserver((observerEntries) => {
  observerEntries.forEach((entry) => {
    if (entry.target instanceof floatingSparksBackgroundEffect) {
      entry.target.style.setProperty(
        "--container-height",
        `${entry.contentRect.height}px`,
      );
    }
  });
});

/**
 * Function to load HTML content into a target element.
 * @author rianlmci on Github, with inspiration from w3schools
 * @see {@link https://www.w3tutorials.net/blog/make-header-and-footer-files-to-be-included-in-multiple-html-pages/#how-to-include-headersfooters-with-javascript}
 * @param {string} elementId the element the HTML will be inserted into
 * @param {string} filePath the filepath of the html
 */
async function loadHTMLIntoId(elementId, filePath) {
  try {
    // Fetch the external HTML file
    const response = await fetchDataFromFile(filePath);
    // Extract HTML text from the response
    const html = await response.text();
    // Insert the HTML into the target element
    const element = document.getElementById(elementId);
    if (element) {
      element.innerHTML = html;
    } else {
      throw new Error(`Element with ID "${elementId}" not found`);
    }
  } catch (error) {
    console.error("Error loading content:", error);
    const element = document.getElementById(elementId);
    if (element) {
      element.innerHTML =
        `<p>Error loading content into element! The error was ${error}</p>`;
    }
  }
}

/**
 * Updates the page's title based on the current path or address.
 * @author rianlmci on Github
 */
function updateTitle() {
  const filename = globalThis.location.pathname;

  const results = filename.split(/[\/\\]/);

  let directoryName = "";

  if (results) {
    let index = results.length - 1;
    while (
      (results[index] == "" || results[index] == "index.html") && index > 0
    ) {
      index--;
    }
    directoryName = results[index];
  }
  const dashes = /-|_/g;
  directoryName = directoryName.replaceAll(dashes, " ");
  const firstLetter = /(?:^|\s)\S/g;
  directoryName = directoryName.replace(
    firstLetter,
    (letter) => letter.toUpperCase(),
  );

  if (directoryName === "") directoryName = "Home";

  document.title = `Rianna McIntyre's ${directoryName}`;
}

/**
 * @param {string} filepath - the path to the file being fetched
 * @returns {Response} response - the response from fetching the data from the file
 */
async function fetchDataFromFile(filepath) {
  try {
    const response = await fetch(filepath);

    if (!response.ok) {
      throw new Error(
        `HTTP response error fetching data from ${filepath}! Status Code: ${response.status}`,
      );
    }
    return response;
  } catch (error) {
    throw new Error(
      `Error fetching data from ${filepath}! The error is: ${error}`,
    );
  }
}

/**
 * Shows and hides the button that navigates the user to the top of the main content,
 * depending on if they have scrolled or not.
 * @author  rianlmci on Github, with inspiration from flyingturtles of Stack Overflow
 * @param {HTMLElement} mainAreaContainer the main scroll container
 * @see {@link https://stackoverflow.com/a/68450962}
 */
function showHideToTopButton() {
  const toTopButton = document.getElementById("to-top-button");
  const scrollHeightThreshold = 0;
  if (toTopButton) {
    if (this.scrollTop > scrollHeightThreshold) {
      toTopButton.style.opacity = "1";
      toTopButton.onclick = () => {
        scrollToTopOfContainer(this);
      };
    } else {
      toTopButton.style.opacity = "0";
      toTopButton.onclick = null;
    }
  }
}

/**
 * Helper function, sets the scroll bar to the top of the container
 * @param {HTMLElement} container container we are scrolling
 */
function scrollToTopOfContainer(container) {
  container.scrollTo({ top: 0, behavior: "smooth" });
}

/**
 * Defines custom HTML elements
 */
function defineAllCustomElements() {
  const elementDictionary = {
    "custom-footer-address": customFooterAddress,
    "custom-nav": customNav,
    "to-top-button-container": toTopButtonContainer,
    "main-background": mainBackground,
    "main-background-overlay": mainBackgroundOverlay,
    "floating-sparks-background-effect": floatingSparksBackgroundEffect,
  };

  for (const [key, value] of Object.entries(elementDictionary)) {
    customElements.define(key, value);
  }
}

/**
 * @summary sets up the event logic for scrolling navigation links
 * @author rianlmci on Github
 * @param {string} navLinkClassName the class name assigned to all navigation anchor tags
 * @param {object} options optional object that can passed for different scrolling behaviors @see {@link https://developer.mozilla.org/en-US/docs/Web/API/Element/scrollIntoView#options}
 * @requires ID on the scroll target that matches anchor tags' HREF value.
 * @requires Scrollable parent element for the link target. @see {@link https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overflow}
 * @throws if elements with ``navLinkClassName`` are not anchor tags
 * @throws if elements with ``navLinkClassName`` do not have HREF
 * @throws if elements with ``navLinkClassName``'s HREF value is not an ``#id``
 */
function setUpScrollNavItems(
  navLinkClassName,
  options = { behavior: "smooth", block: "start", inline: "center" },
) {
  const scrollNavLinks = document.getElementsByClassName(navLinkClassName);
  for (const scrollNavLink of scrollNavLinks) {
    if (scrollNavLink.tagName !== `A`) {
      throw new Error(
        `Element with class name ${navLinkClassName} was not an anchor tag!`,
      );
    }

    const linkID = scrollNavLink.getAttribute("href");

    if (!linkID) {
      throw new Error(
        `an anchor tag with class name ${navLinkClassName} did not have an href`,
      );
    }

    if (!linkID.startsWith(`#`)) {
      throw new Error(
        `a scroll nav link should have an href value of an #ID "${linkID}" is not an #ID.`,
      );
    }

    scrollNavLink.onclick = (event) => {
      event.preventDefault();
      scrollToElement(linkID, options);
    };
  }
}

/**
 * @summary Scrolls the container for the ``scrollTargetName`` to that element.
 * @author rianlmci on Github
 * @param {string} scrollTargetName The element on your webpage you would like to scroll to.
 * This can be something like an #id, .class, or element-name.
 * @param {object} options optional object that can passed for different scrolling behaviors @see {@link https://developer.mozilla.org/en-US/docs/Web/API/Element/scrollIntoView#options}
 * @requires Scrollable parent element. @see {@link https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overflow}
 */
function scrollToElement(
  scrollTargetName,
  options = { behavior: "smooth", block: "start", inline: "center" },
) {
  const element = document.querySelector(scrollTargetName);

  if (!element) {
    throw new Error(
      `Could not find an element labeled as ${scrollTargetName}! Try checking your spelling, or reviewing your HTML!`,
    );
  }

  element.scrollIntoView(options);
}

export {
  defineAllCustomElements,
  fetchDataFromFile,
  loadHTMLIntoId,
  setUpScrollNavItems,
  showHideToTopButton,
  updateTitle,
};
