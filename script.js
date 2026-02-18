document.addEventListener("DOMContentLoaded", () => {

    // ===== ARTISTAS =====
    const artistsData = [
        { name: "Zé Neto e cristiano", image: "imagens/artista-ze-neto.jpg" },
        { name: "Gustavo Lima", image: "imagens/artista-gustavo-limma.jpg" },
        { name: "Jorge Mateus", image: "imagens/artista-jorge-mateus.jpg" },
        { name: "Mc Je da Portela", image: "imagens/artista-mc-je-da-portela.jpg" },
        { name: "Luan Santana", image: "imagens/artista-luan-santana.jpg" },
        { name: "Mateus Kauan", image: "imagens/artista-mateus-kauan.jpg" },
        { name: "Zé neto", image: "imagens/artista-ze-neto.jpg" },

    ];

    // ===== ÁLBUNS =====
    const albumsData = [
        { name: "CAJU", artist: "Liniker", image: "imagens/album-caju.jpg" },
        { name: "O Céu Explica tudo (AO VIVO)", artist: "Henrique e Juliano", image: "imagens/album-ceu-explica.jpg" },
        { name: "Escandalo intimo", artist: "Luiza Sonza", image: "imagens/album-escandalo.jpg" },
        { name: "O que é que tem?", artist: "Luan Santana", image: "imagens/album-hit-me.jpg" },
        { name: "Nada Como um Dia Após o outro", artist: "Racionais MC's", image: "imagens/album-racionais.jpg" },
        { name: "Luan Santana Hits", artist: "Luan Santana", image: "imagens/album-white-noise.jpg" },
    ];

    const artistsGrid = document.querySelector(".artists-grid");
    const albumsGrid = document.querySelector(".albums-grid");

    // ===== FUNÇÃO CRIAR CARD =====
    function createCard(data, className) {
        const card = document.createElement("div");
        card.classList.add(className);

        card.innerHTML = `
            <div class="card-img">
                <img src="${data.image}" alt="${data.name}">
                <button class="play-btn">▶</button>
            </div>
            <h3>${data.name}</h3>
            <p>${className === "artist-card" ? "Artista" : "Álbum"}</p>
        `;

        // clique no card
        card.addEventListener("click", () => {
            alert(`Você clicou em ${data.name}`);
        });

        return card;
    }

    // ===== CARREGAR ARTISTAS =====
    artistsData.forEach(artist => {
        artistsGrid.appendChild(createCard(artist, "artist-card"));
    });

    // ===== CARREGAR ÁLBUNS =====
    albumsData.forEach(album => {
        albumsGrid.appendChild(createCard(album, "album-card"));
    });

});
