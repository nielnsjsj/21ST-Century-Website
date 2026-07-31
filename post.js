const literatureData = [
  {
    id: "1",
    title: "I am a Filipino",
    author: "Carlos P. Romulo",
    era: "post-colonial",
    genre: "Essay",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Carlos_P._Romulo.jpg/440px-Carlos_P._Romulo.jpg",
    description: "A foundational essay celebrating national identity, resilience, and democratic heritage.",
    meaning: "Written on the eve of WWII, it serves as a rallying manifesto asserting the dignity of the Filipino identity born from Eastern roots and Western democratic ideals.",
    example: "'I am a Filipino, inheritor of a glorious past, hostage to the uncertain future. I must prove equal to a two-fold task—the task of meeting my responsibility to the past, and the task of performing my obligation to the future.'",
    youtubeId: "dQw4w9WgXcQ"
  },
  {
    id: "2",
    title: "Dekada '70",
    author: "Lualhati Bautista",
    era: "martial-law",
    genre: "Novel / Protest Literature",
    image: "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1215488901i/1431557.jpg",
    description: "Follows Amanda Bartolome and her family navigating state oppression and activism during Martial Law.",
    meaning: "Depicts the political awakening of a middle-class mother witnessing her sons join political movements against dictatorship.",
    example: "'Ang kapayapaan ay hindi lamang kawalan ng giyera kundi presence ng katarungan.'",
    youtubeId: ""
  },
  {
    id: "3",
    title: "A Heritage of Smallness",
    author: "Nick Joaquin (Quijano de Manila)",
    era: "post-edsa",
    genre: "Essay",
    image: "https://upload.wikimedia.org/wikipedia/commons/f/fd/Nick_Joaquin_Portrait_from_Fringe.jpg",
    description: "A cultural commentary on the Filipino habit of thinking, building, and buying in small increments.",
    meaning: "Critiques societal micro-transactions (tingi system, sari-sari stores, baroto boats) and urges Filipinos to embrace bigger ambitions.",
    example: "'Society for the Filipino is a small rowboat: the barangay... Commerce for the Filipino is the tingi: fractional trading.'",
    youtubeId: ""
  },
  {
    id: "4",
    title: "Biag ni Lam-ang",
    author: "Pedro Bucaneg (Transcribed)",
    era: "oral",
    genre: "Epic (Epiko)",
    image: "https://blog.alamatbookseries.com/assets/lam-ang.jpg",
    description: "An Ilocano epic describing the supernatural birth, heroic adventures, death, and resurrection of Lam-ang.",
    meaning: "Preserves pre-colonial values of bravery, filial loyalty, courtship rituals, and spiritual rebirth.",
    example: "Lam-ang speaks immediately upon birth, choosing his own name and setting out to avenge his father's death.",
    youtubeId: ""
  },
  {
    id: "5",
    title: "Mobile Phone Text Tula",
    author: "Various Digital Writers",
    era: "emerging",
    genre: "Digital Poetry",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600",
    description: "Short poems (often 4-line Tanaga structure) created and shared via SMS or social messaging apps.",
    meaning: "Democratizes poetry by leveraging mobile technology, allowing instant viral sharing among youth.",
    example: "Sa pindot ng cellphone / Tula ay umusbong / Sa mabilis na alon / Ng bagong panahon.",
    youtubeId: ""
  }
];

function renderCards(data) {
  const grid = document.getElementById('literatureGrid');

  grid.innerHTML = data.map(item => `
    <div class="card">
      <img src="${item.image}" alt="${item.title}" class="card-img">

      <div class="card-content">

        <span class="badge">${item.genre}</span>

        <h3>${item.title}</h3>

        <div class="card-author">
          By ${item.author}
        </div>

        <p class="card-desc">
          ${item.description}
        </p>

        <button class="btn" onclick="openModal('${item.id}')">
          View Details & Example
        </button>

      </div>
    </div>
  `).join('');
}

function filterEra(era) {

  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.remove('active');
  });

  event.target.classList.add('active');

  if (era === 'all') {
    renderCards(literatureData);
  } else {
    const filtered = literatureData.filter(item => item.era === era);
    renderCards(filtered);
  }
}

function searchWorks() {

  const query = document
    .getElementById('searchInput')
    .value
    .toLowerCase();

  const filtered = literatureData.filter(item =>

    item.title.toLowerCase().includes(query) ||

    item.author.toLowerCase().includes(query) ||

    item.genre.toLowerCase().includes(query) ||

    item.description.toLowerCase().includes(query)

  );

  renderCards(filtered);
}

function openModal(id) {

  const item = literatureData.find(i => i.id === id);

  const modalBody = document.getElementById('modalBody');

  modalBody.innerHTML = `

    <h2>${item.title}</h2>

    <p style="color:#6b7280;font-style:italic;margin-bottom:1rem;">
      Author: ${item.author} | Genre: ${item.genre}
    </p>

    <hr style="margin-bottom:1rem;border:none;border-top:1px solid #e5e7eb;">

    <h4 style="color:var(--primary);margin-bottom:.3rem;">
      Literary Meaning & Context
    </h4>

    <p style="margin-bottom:1rem;">
      ${item.meaning}
    </p>

    <h4 style="color:var(--primary);margin-bottom:.3rem;">
      Excerpt / Key Example
    </h4>

    <blockquote style="background:#f3f4f6;padding:.8rem 1rem;border-left:4px solid var(--secondary);margin-bottom:1rem;font-style:italic;">
      ${item.example}
    </blockquote>

    ${item.youtubeId ? `
      <h4 style="color:var(--primary);margin-bottom:.3rem;">
        Video Commentary
      </h4>

      <div class="video-container">
        <iframe
          src="https://www.youtube.com/embed/${item.youtubeId}"
          allowfullscreen>
        </iframe>
      </div>
    ` : ''}

  `;

  document.getElementById('itemModal').style.display = 'flex';
}

function closeModal() {
  document.getElementById('itemModal').style.display = 'none';
}

renderCards(literatureData);