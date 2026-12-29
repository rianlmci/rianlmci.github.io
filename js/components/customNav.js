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
        "https://docs.google.com/document/d/1SoSS7juWALuWKbWZnU3-DId0KBydtlND/edit?usp=sharing&ouid=111779512617403857500&rtpof=true&sd=true"
      >
        SWE
      </a>
      </li>
      <li class="vertical-dropdown-navigation-item">
        <a
        class="horizontal-navigation-link"
        href = 
        "https://docs.google.com/document/d/1kmNGBDB8sJvq4hv91X3i3dhw-UUmdoif09bUq_VTYAg/edit?usp=sharing"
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
