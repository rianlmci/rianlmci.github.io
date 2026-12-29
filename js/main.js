import * as Utils from "./utils/utils.js";

document.addEventListener("DOMContentLoaded", async () => {
  Utils.defineAllCustomElements();
  Utils.updateTitle();
  const hasSideNav =
    document.getElementById("main-area-container-with-side-nav") !== null;
  const mainAreaContainer = hasSideNav
    ? document.getElementById("main-area-container-with-side-nav")
    : document.getElementById("main-area-container");
  mainAreaContainer.addEventListener("scroll", Utils.showHideToTopButton);
  if (hasSideNav) {
    Utils.setUpScrollNavItems("main-content-navigation-link");
  }
  switch (document.title) {
    case "Rianna McIntyre's Home":
      try {
        const portfolioCreator = await import(
          "./portfolio/portfolioCreator.js"
        );
        const portfolioData = await portfolioCreator.getProjectData(true);
        portfolioCreator.setPortfolioItems(portfolioData);
        const portfolioLoading = document.getElementById("portfolio-loading");
        const portfolioContent = document.getElementById("portfolio-content");
        portfolioLoading.classList.toggle("hidden");
        portfolioContent.classList.toggle("hidden");
      } catch (error) {
        throw new Error(`Error getting project data! the error was ${error}!`);
      }
      break;
    case "Rianna McIntyre's Projects":
      try {
        const portfolioCreator = await import(
          "./portfolio/portfolioCreator.js"
        );
        const portfolioData = await portfolioCreator.getProjectData(false);
        portfolioCreator.setProjectCounter(portfolioData);
        portfolioCreator.setPortfolioTypeButtons(portfolioData);
        portfolioCreator.setPortfolioItems(portfolioData);
        const portfolioLoading = document.getElementById("portfolio-loading");
        const portfolioContent = document.getElementById("portfolio-content");
        portfolioLoading.classList.toggle("hidden");
        portfolioContent.classList.toggle("hidden");
      } catch (error) {
        throw new Error(`Error getting project data! the error was ${error}!`);
      }
      break;
  }
});
