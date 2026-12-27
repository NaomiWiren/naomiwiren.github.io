{
  const projects = [
    // [page name, thumbnail, title, description]
    [
      'anythingworld', 
      'AnythingWorld.png', 
      'Anything World Unity Plugin', 
      'Developed the tool for Unity users to interface with the capabilities of Anything World, ranging from streaming in assets from the web to ML-powered automatic rigging.'
    ],
    [
      'battlesweeper', 
      'Battlesweeper.png', 
      'Battlesweeper', 
      'Developed as part of Grads in Games \'Search for a Star\' competition in 2022. A combination of Battleships and Minesweeper, the game showcases my proficiencies with local multiplayer capabilities and game AI.'
    ],
    [
      'fearingmirrors',
      'ELVTRGameWriting_Alt.png',
      '\'Fearing Mirrors\'',
      'A game story developed during the Game Writing course headed by Lorne Nudel. Developed script work, character biography, and lore item descriptions for a game about identity and dysmorphia.'
    ],
    [
      'ugj', 
      'GameJam.png', 
      'University Game Jam', 
      'Annually, I\'ve taken part in the University of Portsmouth Game Jam, a week-long game jam with a focus on healthy development cycles and experimentation. Taken part both in teams and individually.'
    ],
    [
      'unityexperiments', 
      'UnityExperiments.png', 
      'Unity Experiments', 
      'A collection of the different coursework I developed throughout my BSc at the University of Portsmouth. Coursework touches upon gameplay programming fundamentals, linear algebra, tools development, and game AI.'
    ],
    [
      'characterwork', 
      'CharacterWork_NoTitle.png', 
      'Character Work', 
      'As a hobby, I develop characters that occasionally are used for tabletop purposes or general story development. This page is a collection of the characters I have refined.'
    ]
  ];

  const script = document.currentScript;
  const { from = 0, to = projects.length, mainproject } = script.dataset;
  const briefinfo = mainproject !== undefined && mainproject !== 'false';

  script.insertAdjacentHTML('afterend', projects.slice(from, to).map(
    ([page, image, title, text]) => {
    
    const angle = (Math.random() * 15 - 7.5).toFixed(1);

    return `
    <a href="projects/${page}">
      <div class="project">
        <img src="assets/thumbnails/${image}" class="thumbnail">
        ${briefinfo 
          ? `<h1 style="--angle: ${angle}deg;" data-overlay="${title}">${title}</h1>` 
          : `<div class="project-text"><h1 style="--angle: ${angle}deg;" data-overlay="${title}">${title}</h1><p>${text}</p></div>`}
      </div>
    </a>`}).join(''));
}