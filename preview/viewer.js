const axolotl = {
  name: 'Axolotl',
  src: 'axolotl/index.html',
  hint: 'It follows the cursor and may snap at it.',
  touch: 'Drag your finger for the axolotl to follow.'
};

const scenes = {
  sharks: {
    name: 'Sharks',
    src: 'sharks/index.html',
    hint: 'Hold the cursor still for two seconds to draw a whitetip closer.',
    touch: 'Hold for two seconds to draw a whitetip closer.'
  },
  axolotl,
  'axolotl-pink': {
    ...axolotl,
    name: 'Axolotl (pink)',
    src: 'axolotl/index.html?morph=leucistic'
  },
  cuttlefish: {
    name: 'Cuttlefish',
    src: 'cuttlefish/index.html',
    hint: 'It may strike at a slow cursor or release ink to escape a fast one.',
    touch: 'Drag slowly, then quickly towards the cuttlefish.'
  },
  reef: {
    name: 'Coral reef',
    src: 'reef/index.html',
    hint: 'Hold the cursor still to make damselfish charge it.',
    touch: 'Touch and hold to make damselfish charge.'
  },
  'axolotl-saver': {
    name: 'Axolotl screensaver',
    src: 'axolotl/index.html?saver=1',
    hint: 'The axolotl moves through its canal. No cursor needed.',
    touch: 'The axolotl moves on its own. No touch needed.'
  }
};

const id = new URLSearchParams(location.search).get('scene');
if (!Object.hasOwn(scenes, id)) {
  location.replace('../');
} else {
  const scene = scenes[id];
  const frame = document.querySelector('iframe');
  const hint = document.querySelector('#hint');
  document.title = scene.name + ' · Underwater';
  document.querySelector('h1').textContent = scene.name;
  const saver = id === 'axolotl-saver';
  document.querySelector('.download').href = saver
    ? '../downloads/Axolotl-saver.zip'
    : '../downloads/Underwater.zip';
  if (saver) document.querySelector('#phone').textContent = 'This screensaver is made for a computer screen.';
  hint.textContent = matchMedia('(pointer: coarse)').matches ? scene.touch : scene.hint;
  frame.title = scene.name;
  frame.addEventListener('load', () => {
    if (!frame.contentWindow.pelagic) hint.textContent = 'Preview unavailable. This scene needs WebGL.';
  });
  frame.src = scene.src;
}
