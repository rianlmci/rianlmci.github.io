import * as Utils from "./utils/utils.js";

document.addEventListener("DOMContentLoaded", async () => {
  Utils.defineAllCustomElements();
  Utils.updateTitle();
  const mainAreaContainer = document.querySelector("main > div");
  mainAreaContainer.addEventListener("scroll", Utils.showHideToTopButton);

  switch (document.title) {
    case "Rianna McIntyre's Home":
      await doPortfolioWork(true);
      break;
    case "Rianna McIntyre's Projects":
      await doPortfolioWork(false);
      break;
  }
});

/**
 * Does portfolio preparation work based on the page we are on
 * @param {boolean} isHome if we are home page or not
 */
async function doPortfolioWork(isHome) {
  try {
    const portfolioCreator = await import(
      "./portfolio/portfolioCreator.js"
    );

    const portfolioData = await portfolioCreator.getProjectData(isHome);

    if (!isHome) {
      portfolioCreator.setProjectCounter(portfolioData);
      portfolioCreator.setPortfolioTypeButtons(portfolioData);
    }

    portfolioCreator.setPortfolioItems(portfolioData);
  } catch (error) {
    throw new Error(`Error getting project data! the error was ${error}!`);
  }
}
