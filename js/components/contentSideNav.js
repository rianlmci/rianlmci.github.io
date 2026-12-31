import { scrollToElement } from "../utils/utils.js";

export class contentSideNav extends HTMLElement {
  constructor() {
    super();
    const allH2 = document.querySelectorAll("h2");
    if (allH2) {
      const mainContent = document.querySelector("main > div");
      mainContent.setAttribute("id", "main-area-container-with-side-nav");

      //#region Side Nav
      const sideNav = document.createElement("nav");
      sideNav.setAttribute("id", "side-nav");
      sideNav.classList.add("secondary-box");

      const sideNavTitle = document.createElement("strong");
      sideNavTitle.setAttribute("id", "side-nav-title");
      sideNavTitle.append("Navigation");
      sideNav.append(sideNavTitle);

      const sideNavList = document.createElement("ul");
      sideNavList.setAttribute("id", "side-nav-list");
      //#endregion

      //#region Bottom Nav (side nav, but for mobile)
      const bottomNav = sideNav.cloneNode(false);
      bottomNav.setAttribute("id", "bottom-nav");

      const bottomNavTitle = sideNavTitle.cloneNode(true);
      bottomNavTitle.setAttribute("id", "bottom-nav-title");

      bottomNav.append(bottomNavTitle);

      const bottomNavList = document.createElement("ul");
      bottomNavList.setAttribute("id", "bottom-nav-list");
      //#endregion

      const scrollOptions = {
        behavior: "smooth",
        block: "start",
        inline: "center",
      };
      for (const h2 of allH2) {
        const newID = h2.innerHTML.toLowerCase().replaceAll(" ", "-");
        h2.setAttribute("id", newID);
        const sideNavListItem = document.createElement("li");
        const sideNavLink = document.createElement("a");
        sideNavLink.classList.add("main-content-navigation-link");
        sideNavLink.onclick = (event) => {
          event.preventDefault();
          scrollToElement(`#${newID}`, scrollOptions);
        };
        sideNavLink.setAttribute("href", `#${newID}`);
        sideNavLink.append(h2.innerHTML);
        sideNavListItem.append(sideNavLink);
        sideNavList.append(sideNavListItem);
        const bottomNavListItem = sideNavListItem.cloneNode(false);
        const bottomNavLink = sideNavLink.cloneNode(true);
        //event listeners do not get cloned and need to be added manually
        bottomNavLink.onclick = (event) => {
          event.preventDefault();
          scrollToElement(`#${newID}`, scrollOptions);
        };
        bottomNavListItem.append(bottomNavLink);
        bottomNavList.append(bottomNavListItem);
      }
      sideNav.append(sideNavList);
      bottomNav.append(bottomNavList);
      mainContent.prepend(sideNav);
      const main = document.querySelector("main");
      main.insertAdjacentElement("afterend", bottomNav);
    }
    this.outerHTML = ``;
  }
}
