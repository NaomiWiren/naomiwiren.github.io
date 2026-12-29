const root = new URL('.', document.currentScript.src).href;

const savedTheme = localStorage.getItem('theme') == 'light' ? 'light' : 'dark';

document.documentElement.setAttribute('data-theme', savedTheme);

document.currentScript.insertAdjacentHTML('afterend', `
<header>
  <nav>
    <div class="navigation-hyperlinks">
      <a href="${root}projects">Projects</a>
      <a class="desktop-only" href="${root}#about-me">About Me</a>
      <a class="mobile-only" href="${root}about-me">About Me</a>
      <a href="${root}files/CV.pdf" target="_blank">CV</a>
      <a id="theme-toggle">${savedTheme === 'light' ? 'Dark Mode' : 'Light Mode'}</a>
    </div>
    <a href="${root}" class="navigation-logo">
      <img src="${root}assets/Logo.png" class="logo default" alt="Home">
      <img src="${root}assets/Logo_Alt.png" class="logo hover" alt="">
    </a>
  </nav>
</header>`);

const defaultLogo = document.querySelector('.navigation-logo .default');
const hoverLogo = document.querySelector('.navigation-logo .hover');

function updateLogos(theme) {
	if (theme === 'light') {
		defaultLogo.src = `${root}assets/Logo_Alt.png`;
		hoverLogo.src = `${root}assets/Logo.png`;
	} else {
		defaultLogo.src = `${root}assets/Logo.png`;
		hoverLogo.src = `${root}assets/Logo_Alt.png`;
	}

  console.log(theme);
}

updateLogos(savedTheme);

const toggleBtn = document.getElementById('theme-toggle');

toggleBtn.addEventListener('click', () => {
	const current = document.documentElement.getAttribute('data-theme');
	const next = current === 'light' ? 'dark' : 'light';
	
	document.documentElement.setAttribute('data-theme', next);
	localStorage.setItem('theme', next);
	toggleBtn.textContent = next === 'light' ? 'Dark Mode' : 'Light Mode';

  updateLogos(next);
});