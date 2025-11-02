const memes = [
    { title: "Distracted guy", image: "https://i.imgflip.com/1ur9b0.jpg", description: "The guy looks at another girl while his girlfriend is indignant." },
    { title: "Mocking SpongeBob", image: "https://i.imgflip.com/1otk96.jpg", description: "SpongeBob repeats words in an ironic manner." },
    { title: "A woman yells at a cat", image: "https://i.imgflip.com/345v97.jpg", description: "A woman screams, a cat sits in front of a dish. Sarcasm and conflict." },
    { title: "Drake chooses", image: "https://i.imgflip.com/30b1gx.jpg", description: "Drake rejects the top and approves the bottom - comparison of options." },
    { title: "Steven Crowder", image: "https://i.imgflip.com/24y43o.jpg", description: "Steven Crowder with a sign, inviting you to change your mind." },
    { title: "Bernie Sanders", image: "https://upload.wikimedia.org/wikipedia/en/0/0f/Bernie_Sanders_mittens.jpg", description: "Bernie wearing mittens at the inauguration. Viral meme of 2021." },
    { title: "Expanding Brain", image: "https://i.imgflip.com/1jwhww.jpg", description: "Four panels with an expanding brain - a progression of ideas." },
    { title: "Is this a dove?", image: "https://i.imgflip.com/1o00in.jpg", description: "An anime character points to a butterfly and asks, 'Is that a dove?'" },
    { title: "Two buttons", image: "https://i.imgflip.com/1g8my4.jpg", description: "The man doesn't know which of the two buttons to press." },
    { title: "Disaster girl", image: "https://i.imgflip.com/23ls.jpg", description: "The girl smiles ominously against the backdrop of a burning house." }
  ];
  
  const gallery = document.getElementById('gallery');
  
  memes.forEach(meme => {
    const card = document.createElement('div');
    card.className = 'meme-card';
    card.innerHTML = `
      <img src="${meme.image}" alt="${meme.title}">
      <div class="info">
        <h2>${meme.title}</h2>
        <p>${meme.description}</p>
      </div>
    `;
    gallery.appendChild(card);
  });
  
  // === Light / Dark Mode ===
const themeBtn = document.getElementById('theme-toggle');
const savedTheme = localStorage.getItem('theme') || 'dark';

if (savedTheme === 'light') {
  document.body.classList.add('light-mode');
  themeBtn.textContent = '🌞';
} else {
  themeBtn.textContent = '🌙';
}

themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
  const isLight = document.body.classList.contains('light-mode');
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
  themeBtn.textContent = isLight ? '🌞' : '🌙';
});
