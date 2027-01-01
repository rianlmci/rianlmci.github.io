import { Project } from "../models/models.js";

import { fetchDataFromFile } from "../utils/utils.js";

/**
 * Gets projects as data objects from the json file
 * @param {boolean} featuredOnly if we only want the featured projects
 * @returns {Project[]} a list of project data objects
 */
async function getProjectData(featuredOnly) {
  try {
    const response = await fetchDataFromFile("/data/json/projects.json");
    const data = await response.json();
    const projectsJSON = data.projects;

    /** @type {Project[]} */
    const projectData = projectsJSON.map(
      (project) =>
        new Project(
          project.title,
          project.type,
          project.featured,
          project.description,
          project.media,
          project.links,
        ),
    );
    if (featuredOnly) {
      return projectData.filter((project) => project.featured === true);
    } else {
      return projectData;
    }
  } catch (error) {
    throw new Error(`Error creating project data! The error is: ${error}`);
  }
}

/**
 * Gets all unique categories from projects
 * @param {Project[]} projectData
 * @returns {string[]} list of unique categories from all projects
 */
function getAllUniqueTypes(projectData) {
  return [...new Set(projectData.map((project) => project.type))];
}

/**
 * Sets up portfolio type buttons, in ascending order.
 * @param {Project[]} projectData - the project data objects that contain all the types
 * @requires HTMLElement with id of #type-buttons
 */
function setPortfolioTypeButtons(projectData) {
  const portfolioTypeButtonWrapper = document.getElementById("type-buttons");

  const allButton = document.createElement("button");
  allButton.setAttribute("type", "all");
  allButton.classList.add("type-button", "pressed");
  allButton.innerHTML = "all";
  portfolioTypeButtonWrapper.appendChild(allButton);
  allButton.addEventListener("click", () => filterProjectsByType("all"));
  const uniqueTypes = getAllUniqueTypes(projectData);
  uniqueTypes.sort();

  if (portfolioTypeButtonWrapper) {
    uniqueTypes.forEach(
      (type) => {
        const button = document.createElement("button");
        button.setAttribute("class", "type-button");
        button.setAttribute("type", `${type}`);
        button.innerHTML = `${type}`;
        button.addEventListener("click", () => filterProjectsByType(type));
        portfolioTypeButtonWrapper.appendChild(button);
      },
    );
  }
}

/**
 * Visually filters out projects
 * @param {string} type
 * @requires HTMLElement with id of #project-counter
 * @requires HTMLElement with id of #type-buttons
 * @requires HTMLElement with id of #portfolio
 */
function filterProjectsByType(type) {
  const portfolioButtonsContainer = document.getElementById("type-buttons");
  const projectCounter = document.getElementById("project-counter");
  const portfolio = document.getElementById("portfolio");
  let resultTotal = 0;
  for (const project of portfolio.children) {
    if (
      type === "all" || project.getAttribute("data-tags").split(" ")[0] === type
    ) {
      project.classList.remove("hidden");
      resultTotal++;
    } else {
      project.classList.add("hidden");
    }
  }
  projectCounter.innerHTML = `Results: ${resultTotal}`;
  for (const typeButton of portfolioButtonsContainer.children) {
    if (typeButton.getAttribute("type") === type) {
      typeButton.classList.add("pressed");
    } else {
      typeButton.classList.remove("pressed");
    }
  }
}

/**
 * Sets project counter.
 * @param {Project[]} projects the project data objects to be counted
 * @requires HTMLElement with id of #project-counter
 */
function setProjectCounter(projectData) {
  const projectCounter = document.getElementById("project-counter");
  if (projectCounter) {
    projectCounter.innerHTML = `Results: ${projectData.length}`;
  }
}

/**
 * Sets portfolio items, each item contains a project. Projects are sorted by title ascending.
 * @param {Project[]} projects the project data objects to be inserted into the portfolio
 * @requires HTMLElement with id of #project-counter
 * @requires HTMLElement with id of #portfolio
 */
function setPortfolioItems(projectData) {
  const portfolioContainer = document.getElementById("portfolio");
  if (portfolioContainer) {
    projectData.sort((
      project,
      projectOther,
    ) => project.title.localeCompare(projectOther.title)); //alphabetical sort
    projectData.forEach(
      (project) => {
        const projectItem = document.createElement("article");
        projectItem.classList.add("secondary-box", "project-item");
        projectItem.setAttribute(
          "data-tags",
          `${project.type} ${project.featured}`,
        );

        const projectWrapper = document.createElement("div");
        projectWrapper.classList.add("project-wrapper", "full-percent-size");

        const projectTitle = document.createElement("h2");
        projectTitle.classList.add("project-title");
        projectTitle.innerHTML = `${project.title}`;

        const projectMediaContainer = document.createElement("div");
        projectMediaContainer.classList.add(
          "project-media-container",
          "full-percent-size",
          "flex-fully-centered",
        );

        const media = project.media["type"] === "video"
          ? document.createElement("iframe")
          : document.createElement("img");
        if (project.media["type"] === "video") {
          media.classList.add("full-percent-size");
          media.setAttribute("title", `${project.title} Video`);
        } else {
          media.setAttribute("loading", "lazy");
          media.setAttribute(
            "alt",
            `some visuals from the "${project.title}" project`,
          );
          media.setAttribute("width", `${project.media["width"]}`);
          media.setAttribute("height", `${project.media["height"]}`);
        }
        media.setAttribute("src", project.media["url"]);

        projectMediaContainer.append(media);

        const projectDescription = document.createElement("section");
        projectDescription.classList.add("project-description");
        projectDescription.innerHTML = `${project.description}`;

        const projectLinks = document.createElement("section");
        projectLinks.classList.add("project-links", "full-width-percent-size");
        const projectLinksList = document.createElement("ul");
        projectLinksList.classList.add(
          "navigation-item-container",
          "full-width-percent-size",
        );

        for (const [linktype, url] of Object.entries(project.links)) {
          const namespace = "http://www.w3.org/2000/svg";
          const linkContainer = document.createElement("li");
          linkContainer.classList.add("bottom-main-navigation-item");
          const svg = document.createElementNS(namespace, "svg");
          svg.setAttribute("role", "presentation");
          svg.setAttribute("viewBox", "0 0 640 640");
          svg.setAttribute("width", "100%");
          svg.setAttribute("height", "100%");
          svg.setAttribute("class", "navigation-svg");
          const path = document.createElementNS(namespace, "path");
          //default svg is filled question mark
          let svgPath =
            "M320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320C64 461.4 178.6 576 320 576zM320 240C302.3 240 288 254.3 288 272C288 285.3 277.3 296 264 296C250.7 296 240 285.3 240 272C240 227.8 275.8 192 320 192C364.2 192 400 227.8 400 272C400 319.2 364 339.2 344 346.5L344 350.3C344 363.6 333.3 374.3 320 374.3C306.7 374.3 296 363.6 296 350.3L296 342.2C296 321.7 310.8 307 326.1 302C332.5 299.9 339.3 296.5 344.3 291.7C348.6 287.5 352 281.7 352 272.1C352 254.4 337.7 240.1 320 240.1zM288 432C288 414.3 302.3 400 320 400C337.7 400 352 414.3 352 432C352 449.7 337.7 464 320 464C302.3 464 288 449.7 288 432z";
          let linkText = `More stuff about ${project.title.toLowerCase()}!`;
          switch (linktype) {
            case "github":
              svgPath =
                "M280.5 426.5C214.5 418.5 168 371 168 309.5C168 284.5 177 257.5 192 239.5C185.5 223 186.5 188 194 173.5C214 171 241 181.5 257 196C276 190 296 187 320.5 187C345 187 365 190 383 195.5C398.5 181.5 426 171 446 173.5C453 187 454 222 447.5 239C463.5 258 472 283.5 472 309.5C472 371 425.5 417.5 358.5 426C375.5 437 387 461 387 488.5L387 540.5C387 555.5 399.5 564 414.5 558C505 523.5 576 433 576 321C576 179.5 461 64 319.5 64C178 64 64 179.5 64 321C64 432 134.5 524 229.5 558.5C243 563.5 256 554.5 256 541L256 501C249 504 240 506 232 506C199 506 179.5 488 165.5 454.5C160 441 154 433 142.5 431.5C136.5 431 134.5 428.5 134.5 425.5C134.5 419.5 144.5 415 154.5 415C169 415 181.5 424 194.5 442.5C204.5 457 215 463.5 227.5 463.5C240 463.5 248 459 259.5 447.5C268 439 274.5 431.5 280.5 426.5z";
              linkText = "Github";
              break;
            case "itchIO":
              svgPath =
                "M135.9 98.8C114.2 111.7 71.4 160.8 71 173.7L71 195C71 222.1 96.3 245.8 119.2 245.8C146.8 245.8 169.7 223 169.7 195.8C169.7 222.9 191.9 245.8 219.5 245.8C247.1 245.8 268.5 223 268.5 195.8C268.5 222.9 292.1 245.8 319.7 245.8L320.2 245.8C347.8 245.8 371.4 223 371.4 195.8C371.4 222.9 392.9 245.8 420.4 245.8C447.9 245.8 470.2 223 470.2 195.8C470.2 222.9 493.2 245.8 520.7 245.8C543.7 245.8 569 222 569 195L569 173.7C568.6 160.8 525.8 111.6 504.1 98.7C436.7 96.4 389.9 96 320.1 96C250.3 96 155.1 97.1 135.9 98.8zM268.2 233.2C246.2 271.6 190.3 271.9 168.4 233.4C155.2 256.5 125.2 265.5 112.4 261.1C108.5 301.3 98.7 498.2 130.1 530.3C210.1 549 432.2 548.4 509.9 530.3C541.5 498 531.2 298.3 527.6 261.1C514.7 265.5 484.7 256.5 471.6 233.4C449.6 271.9 393.8 271.5 371.8 233.2C364.7 245.7 348.8 262.1 320 262.1C309.6 262.4 299.2 259.9 290.1 254.8C281 249.7 273.4 242.2 268.2 233.2L268.2 233.2zM226.6 287C243.1 287 257.7 287 275.8 306.8C305.1 303.8 334.7 303.8 364 306.8C382.2 287.1 396.8 287.1 413.2 287.1C465.5 287.1 478.4 364.6 497.1 431.5C514.4 493.7 491.6 495.2 463.1 495.2C421 493.6 397.6 463 397.6 432.4C358.3 438.8 295.7 441.2 242 432.4C242 463 218.7 493.6 176.5 495.2C148.1 495.1 125.3 493.6 142.6 431.5C161.3 364.5 174.2 287.1 226.5 287.1L226.5 287zM320 334.8C320 334.8 275.6 375.6 267.6 390L296.6 388.8L296.6 414.1C296.6 415.6 317.9 414.3 319.9 414.3C331.5 414.8 343.2 415.3 343.2 414.1L343.2 388.8L372.2 390C364.2 375.5 319.8 334.8 319.8 334.8L319.9 334.8z";
              linkText = "Itch-Io";
              break;
            case "steam":
              svgPath =
                "M568 320C568 457 456.8 568 319.6 568C205.8 568 110 491.7 80.6 387.6L175.8 426.9C182.2 459 210.7 483.3 244.7 483.3C283.9 483.3 316.6 450.9 314.9 409.8L399.4 349.6C451.5 350.9 495.2 308.7 495.2 256.1C495.2 204.5 453.2 162.6 401.5 162.6C349.8 162.6 307.8 204.6 307.8 256.1L307.8 257.3L248.6 343C233.1 342.1 217.9 346.4 205.1 355.1L72 300.1C82.2 172.4 189.1 72 319.6 72C456.8 72 568 183 568 320zM227.7 448.3L197.2 435.7C202.8 447.3 212.5 456.5 224.4 461.5C251.3 472.7 282.2 459.9 293.4 433.1C298.8 420.1 298.9 405.8 293.5 392.8C288.1 379.8 278 369.6 265 364.2C252.1 358.8 238.3 359 226.1 363.6L257.6 376.6C277.4 384.8 286.8 407.5 278.5 427.3C270.2 447.2 247.5 456.5 227.7 448.3zM401.5 193.8C435.9 193.8 463.8 221.7 463.8 256.1C463.8 290.5 435.9 318.4 401.5 318.4C367.1 318.4 339.2 290.5 339.2 256.1C339.2 221.7 367.1 193.8 401.5 193.8zM401.6 302.8C427.4 302.8 448.4 281.8 448.4 256C448.4 230.2 427.4 209.2 401.6 209.2C375.8 209.2 354.8 230.2 354.8 256C354.8 281.8 375.8 302.8 401.6 302.8z";
              linkText = "Steam";
              break;
            case "writeup":
              svgPath =
                "M64 480L64 184C64 170.7 74.7 160 88 160C101.3 160 112 170.7 112 184L112 472C112 485.3 122.7 496 136 496C149.3 496 160 485.3 160 472L160 160C160 124.7 188.7 96 224 96L512 96C547.3 96 576 124.7 576 160L576 480C576 515.3 547.3 544 512 544L128 544C92.7 544 64 515.3 64 480zM224 192L224 256C224 273.7 238.3 288 256 288L320 288C337.7 288 352 273.7 352 256L352 192C352 174.3 337.7 160 320 160L256 160C238.3 160 224 174.3 224 192zM248 432C234.7 432 224 442.7 224 456C224 469.3 234.7 480 248 480L488 480C501.3 480 512 469.3 512 456C512 442.7 501.3 432 488 432L248 432zM224 360C224 373.3 234.7 384 248 384L488 384C501.3 384 512 373.3 512 360C512 346.7 501.3 336 488 336L248 336C234.7 336 224 346.7 224 360zM424 240C410.7 240 400 250.7 400 264C400 277.3 410.7 288 424 288L488 288C501.3 288 512 277.3 512 264C512 250.7 501.3 240 488 240L424 240z";
              linkText = "Writeup";
              break;
          }
          path.setAttribute("d", svgPath);
          svg.append(path);
          const link = document.createElement("a");
          link.setAttribute("href", url);
          link.innerHTML = linkText;
          linkContainer.append(svg, link);
          projectLinksList.append(linkContainer);
        }
        projectLinks.append(projectLinksList);
        projectWrapper.append(
          projectTitle,
          projectMediaContainer,
          projectDescription,
          projectLinks,
        );
        projectItem.append(projectWrapper);
        portfolioContainer.append(projectItem);
      },
    );
    togglePortfolioVisibility();
  }
}

function togglePortfolioVisibility() {
  const portfolioLoading = document.getElementById("portfolio-loading");
  const portfolioContent = document.getElementById("portfolio-content");
  portfolioLoading.classList.toggle("hidden");
  portfolioContent.classList.toggle("hidden");
}

export {
  getProjectData,
  setPortfolioItems,
  setPortfolioTypeButtons,
  setProjectCounter,
};
