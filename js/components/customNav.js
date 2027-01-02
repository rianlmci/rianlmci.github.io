const HTML = /*html*/ `
<nav id="top-nav-outer-container">
  <ul id="top-nav-container" class="navigation-item-container">
    <li class="top-main-navigation-item">
      <a class="horizontal-navigation-link "href="/">Home</a>
    </li>
    <li class="top-main-navigation-item">
      <a class="horizontal-navigation-link "href="/projects">Projects</a>
    </li>
    <li class="top-main-navigation-item">
      <a class="horizontal-navigation-link "href="/about">About</a>
    </li>
    <input class="hidden" id="resumes-input" type="checkbox" />
    <label for="resumes-input" id="resumes" class="top-main-navigation-item vertical-dropdown-navigation-label">Resumes</label>
    <ul id="resumes-dropdown" class="vertically-anchored-dropdown-navigation-container">  
      <li class="vertical-dropdown-navigation-item">
        <a
        class="horizontal-navigation-link"
        href = 
        "/resumes/software-engineering-resume"
      >
        SWE
      </a>
      </li>
      <li class="vertical-dropdown-navigation-item">
        <a
        class="horizontal-navigation-link"
        href = 
        "/resumes/games-resume"
      >
        Games
      </a>
      </li>  
    </ul>
  </ul>
</nav>
`;

export class customNav extends HTMLElement {
  constructor() {
    super();
  }
  connectedCallback() {
    this.outerHTML = HTML;
  }
}
