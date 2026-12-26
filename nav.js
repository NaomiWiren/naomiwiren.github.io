const root = new URL('.', document.currentScript.src).href;

document.currentScript.insertAdjacentHTML('afterend', `
<header>
  <nav>
    <div class="navigation-hyperlinks">
      <a href="${root}projects">Projects</a>
      <a href="${root}#about-me">About Me</a>
      <a href="${root}files/CV.pdf" target="_blank">CV</a>
    </div>
    <a href="${root}" class="navigation-logo">
      <img src="${root}assets/Logo.png" class="logo default" alt="Home">
      <img src="${root}assets/Logo_Alt.png" class="logo hover" alt="">
    </a>
  </nav>
</header>`);