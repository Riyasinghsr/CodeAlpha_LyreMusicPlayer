// =====================================
// LYRÉ — MUSIC LIBRARY
// =====================================

const songs = [
    {
        id: 1,
        title: "Midnight Dreams",
        artist: "Lilex",
        album: "Midnight Dreams",
        dateAdded: "Dec 19, 2026",
        category: "pop",
        src: "assets/songs/track-01.mp3",
        artwork: "assets/images/track-01.jpg"
    },
    {
        id: 2,
        title: "Golden Hour Haze",
        artist: "Elijah_K",
        album: "Midnight Dreams",
        dateAdded: "Dec 20, 2026",
        category: "pop",
        src: "assets/songs/track-02.mp3",
        artwork: "assets/images/track-02.jpg"
    },
    {
        id: 3,
        title: "Electric Hearts",
        artist: "CSCProd",
        album: "Midnight Dreams",
        dateAdded: "Dec 21, 2026",
        category: "pop",
        src: "assets/songs/track-03.mp3",
        artwork: "assets/images/track-03.jpg"
    },
    {
        id: 4,
        title: "Afterglow",
        artist: "SoulProdMusic",
        album: "Midnight Dreams",
        dateAdded: "Dec 22, 2026",
        category: "pop",
        src: "assets/songs/track-04.mp3",
        artwork: "assets/images/track-04.jpg"
    },
    {
        id: 5,
        title: "Paper Sunroom",
        artist: "LofCosmos",
        album: "The Other Side",
        dateAdded: "Dec 23, 2026",
        category: "indie",
        src: "assets/songs/track-05.mp3",
        artwork: "assets/images/track-05.jpg"
    },
    {
        id: 6,
        title: "The Other Side",
        artist: "Lilex",
        album: "The Other Side",
        dateAdded: "Dec 24, 2026",
        category: "indie",
        src: "assets/songs/track-06.mp3",
        artwork: "assets/images/track-06.jpg"
    },
    {
        id: 7,
        title: "City of Echoes",
        artist: "Shubham_Rhythms",
        album: "The Other Side",
        dateAdded: "Dec 25, 2026",
        category: "indie",
        src: "assets/songs/track-07.mp3",
        artwork: "assets/images/track-07.jpg"
    },
    {
        id: 8,
        title: "The Little Things in Life",
        artist: "geoffharvey",
        album: "The Other Side",
        dateAdded: "Dec 26, 2026",
        category: "indie",
        src: "assets/songs/track-08.mp3",
        artwork: "assets/images/track-08.jpg"
    },
    {
        id: 9,
        title: "Wildflower Wishes",
        artist: "LP-Studio-music",
        album: "The Other Side",
        dateAdded: "Dec 27, 2026",
        category: "indie",
        src: "assets/songs/track-09.mp3",
        artwork: "assets/images/track-09.jpg"
    },
    {
        id: 10,
        title: "Timeless",
        artist: "Playlistsons",
        album: "Timeless",
        dateAdded: "Dec 28, 2026",
        category: "classical",
        src: "assets/songs/track-10.mp3",
        artwork: "assets/images/track-10.jpg"
    },
    {
        id: 11,
        title: "Ethereal Nocturne",
        artist: "FaithVentureMedia",
        album: "Timeless",
        dateAdded: "Dec 29, 2026",
        category: "classical",
        src: "assets/songs/track-11.mp3",
        artwork: "assets/images/track-11.jpg"
    },
    {
        id: 12,
        title: "The First Light",
        artist: "HoggyArt",
        album: "Timeless",
        dateAdded: "Dec 30, 2026",
        category: "classical",
        src: "assets/songs/track-12.mp3",
        artwork: "assets/images/track-12.jpg"
    },
    {
        id: 13,
        title: "Medieval Waltz Music",
        artist: "Tunetank",
        album: "Timeless",
        dateAdded: "Dec 19, 2026",
        category: "classical",
        src: "assets/songs/track-13.mp3",
        artwork: "assets/images/track-13.jpg"
    },
    {
        id: 14,
        title: "Slow Motion Beat",
        artist: "Tunetank",
        album: "Slow Motion",
        dateAdded: "Dec 20, 2026",
        category: "ambient",
        src: "assets/songs/track-14.mp3",
        artwork: "assets/images/track-14.jpg"
    },
    {
        id: 15,
        title: "Still Waters Blues",
        artist: "Misselle",
        album: "Slow Motion",
        dateAdded: "Dec 21, 2026",
        category: "ambient",
        src: "assets/songs/track-15.mp3",
        artwork: "assets/images/track-15.jpg"
    },
    {
        id: 16,
        title: "Indian Classical Music",
        artist: "kiravale",
        album: "Timeless",
        dateAdded: "Dec 22, 2026",
        category: "classical",
        src: "assets/songs/track-16.mp3",
        artwork: "assets/images/track-16.jpg"
    },
    {
        id: 17,
        title: "Indian - Indian Music",
        artist: "ikoliks_aj",
        album: "Timeless",
        dateAdded: "Dec 23, 2026",
        category: "classical",
        src: "assets/songs/track-17.mp3",
        artwork: "assets/images/track-17.jpg"
    },
    {
        id: 18,
        title: "Digital Bloom",
        artist: "BerryDeep",
        album: "Slow Motion",
        dateAdded: "Dec 24, 2026",
        category: "ambient",
        src: "assets/songs/track-18.mp3",
        artwork: "assets/images/track-18.jpg"
    },
    {
        id: 19,
        title: "Into The Night",
        artist: "kontraa",
        album: "Midnight Dreams",
        dateAdded: "Dec 25, 2026",
        category: "pop",
        src: "assets/songs/track-19.mp3",
        artwork: "assets/images/track-19.jpg"
    },
    {
        id: 20,
        title: "Distant Horizons",
        artist: "Crab_Audio",
        album: "Slow Motion",
        dateAdded: "Dec 26, 2026",
        category: "ambient",
        src: "assets/songs/track-20.mp3",
        artwork: "assets/images/track-20.jpg"
    }
];
// =====================================
// CUSTOM PLAYLIST STORAGE
// =====================================

// Load saved playlists from localStorage
let customPlaylists = JSON.parse(
    localStorage.getItem("lyreCustomPlaylists")
) || [];

// Save playlists to localStorage
function saveCustomPlaylists() {

    localStorage.setItem(
        "lyreCustomPlaylists",
        JSON.stringify(customPlaylists)
    );

}

// =====================================
// RENDER CUSTOM PLAYLISTS IN SIDEBAR
// =====================================

function renderCustomPlaylistsSidebar() {

    const playlistContainer = document.getElementById(
        "custom-playlists-list"
    );

    playlistContainer.innerHTML = "";

    customPlaylists.forEach(playlist => {

        const playlistLink = document.createElement("a");

        playlistLink.className = "custom-playlist-link";
        playlistLink.href = "#custom-playlist-view";

        playlistLink.dataset.playlistId = playlist.id;

        const icon = document.createElement("span");
        icon.textContent = "♫";

        const name = document.createElement("span");
        name.textContent = playlist.name;

        playlistLink.appendChild(icon);
        playlistLink.appendChild(name);

        playlistLink.addEventListener("click", event => {

            event.preventDefault();

            openCustomPlaylist(playlist.id);

        });

        playlistContainer.appendChild(playlistLink);

    });

}
// =====================================
// OPEN CUSTOM PLAYLIST
// =====================================

let currentCustomPlaylistId = null;

function openCustomPlaylist(playlistId) {

    const playlist = customPlaylists.find(
        item => item.id === playlistId
    );

    if (!playlist) return;

    currentCustomPlaylistId = playlistId;
    // Highlight the selected playlist in the sidebar

    document.querySelectorAll(".custom-playlist-link").forEach(link => {
        link.classList.toggle(
            "active",
            link.dataset.playlistId === playlistId
        );
    });

    // Get songs belonging to this playlist
    const playlistSongs = playlist.songIds
        .map(songId => songs.find(song => song.id === songId))
        .filter(Boolean);

    // Update playlist heading
    document.getElementById("custom-playlist-title").textContent =
        playlist.name;

    document.getElementById("custom-playlist-description").textContent =
        `${playlistSongs.length} songs in this playlist`;

    // Show custom playlist section
    document.getElementById("custom-playlist-view").hidden = false;

    // Display playlist songs
    renderCustomPlaylistSongs(playlistSongs);

    // Scroll to playlist section
    document.getElementById("custom-playlist-view").scrollIntoView({
        behavior: "smooth"
    });

}


// =====================================
// RENDER CUSTOM PLAYLIST SONGS
// =====================================

function renderCustomPlaylistSongs(playlistSongs) {

    const container = document.getElementById(
        "custom-playlist-tracks"
    );

    container.innerHTML = "";

    if (playlistSongs.length === 0) {

        const message = document.createElement("p");

        message.className = "playlist-song-empty";
        message.textContent = "This playlist is empty. Add some songs to get started.";

        container.appendChild(message);

        return;

    }

    playlistSongs.forEach(song => {

        const originalIndex = songs.findIndex(
            item => item.id === song.id
        );

        const songRow = document.createElement("div");

        songRow.className = "track-row playlist-track";
        songRow.dataset.index = originalIndex;

        songRow.innerHTML = `
            <span class="track-number">
                ${String(originalIndex + 1).padStart(2, "0")}
            </span>

            <img src="${song.artwork}"
                alt="${song.title}"
                class="track-artwork">

            <div class="track-info">
                <h4>${song.title}</h4>
                <p>${song.artist}</p>
            </div>

            <span class="track-category">
                ${song.category}
            </span>

            <span class="track-duration">
                --:--
            </span>
        `;

        songRow.style.cursor = "pointer";

        songRow.addEventListener("click", () => {

            const songIndex = songs.findIndex(
                item => item.id === song.id
            );

            if (songIndex === -1) return;

            activeAlbumSongs = playlistSongs;

            currentSongIndex = songIndex;

            renderPlaylist(playlistSongs);

            loadSong(currentSongIndex);

            playSong();

        });

        container.appendChild(songRow);

    });

    loadSongDurations();

}

// =====================================
// PLAY ENTIRE CUSTOM PLAYLIST
// =====================================

const customPlaylistPlayBtn = document.getElementById(
    "custom-playlist-play"
);

customPlaylistPlayBtn.addEventListener("click", () => {

    if (!currentCustomPlaylistId) return;

    const playlist = customPlaylists.find(
        item => item.id === currentCustomPlaylistId
    );

    if (!playlist) return;

    const playlistSongs = playlist.songIds
        .map(songId => songs.find(song => song.id === songId))
        .filter(Boolean);

    if (playlistSongs.length === 0) return;

    // Set custom playlist as active queue
    activeAlbumSongs = playlistSongs;

    // Start from first song
    const firstSongIndex = songs.findIndex(
        song => song.id === playlistSongs[0].id
    );

    if (firstSongIndex === -1) return;

    currentSongIndex = firstSongIndex;

    renderPlaylist(playlistSongs);

    loadSong(currentSongIndex);

    playSong();

});
// =====================================
// RENDER SONGS IN PLAYLIST MODAL
// =====================================

const playlistSongList = document.getElementById("playlist-song-list");
const playlistSongSearch = document.getElementById("playlist-song-search");
const selectedSongCount = document.getElementById("selected-song-count");

// Store selected song IDs
let selectedPlaylistSongIds = new Set();
let editingPlaylistId = null;

function renderPlaylistSongSelection() {

    const searchTerm = playlistSongSearch.value.trim().toLowerCase();

    playlistSongList.innerHTML = "";

    const filteredSongs = songs.filter(song =>
        `${song.title} ${song.artist}`.toLowerCase().includes(searchTerm)
    );

    if (filteredSongs.length === 0) {

        const emptyMessage = document.createElement("p");
        emptyMessage.className = "playlist-song-empty";
        emptyMessage.textContent = "No songs found.";

        playlistSongList.appendChild(emptyMessage);
        return;

    }

    filteredSongs.forEach(song => {

        const label = document.createElement("label");
        label.className = "playlist-song-option";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.value = song.id;
        checkbox.checked = selectedPlaylistSongIds.has(String(song.id));

        checkbox.addEventListener("change", () => {

            if (checkbox.checked) {
                selectedPlaylistSongIds.add(String(song.id));
            } else {
                selectedPlaylistSongIds.delete(String(song.id));
            }

            updateSelectedSongCount();

        });

        const artwork = document.createElement("img");
        artwork.src = song.artwork;
        artwork.alt = song.title;

        const details = document.createElement("div");
        details.className = "playlist-song-details";

        const title = document.createElement("h4");
        title.textContent = song.title;

        const artist = document.createElement("p");
        artist.textContent = song.artist;

        details.appendChild(title);
        details.appendChild(artist);

        label.appendChild(checkbox);
        label.appendChild(artwork);
        label.appendChild(details);

        playlistSongList.appendChild(label);

    });

    updateSelectedSongCount();

}


// Update selected song counter
function updateSelectedSongCount() {

    selectedSongCount.textContent =
        `${selectedPlaylistSongIds.size} selected`;

}


// Search songs
playlistSongSearch.addEventListener("input", () => {

    renderPlaylistSongSelection();

});
// =====================================
// CREATE CUSTOM PLAYLIST
// =====================================

const createPlaylistBtn = document.getElementById("create-playlist");
const createPlaylistModal = document.getElementById("create-playlist-modal");
const closePlaylistModal = document.getElementById("close-playlist-modal");
const createPlaylistForm = document.getElementById("create-playlist-form");
const playlistNameInput = document.getElementById("playlist-name");
const playlistError = document.getElementById("playlist-error");


// Open Modal — Create Playlist
createPlaylistBtn.addEventListener("click", () => {

    editingPlaylistId = null;
    createPlaylistModal.querySelector(".modal-header h2").innerHTML =
        'Create Playlist<span>.</span>';

    createPlaylistForm.querySelector('button[type="submit"]').textContent =
        "Create Playlist";

    playlistNameInput.value = "";
    playlistNameInput.readOnly = false;

    playlistError.hidden = true;

    selectedPlaylistSongIds.clear();
    playlistSongSearch.value = "";

    renderPlaylistSongSelection();

    createPlaylistModal.showModal();

});


// Open Modal — Add Songs
const customPlaylistAddBtn = document.getElementById("custom-playlist-add");
const customPlaylistRenameBtn = document.getElementById("custom-playlist-rename");
const customPlaylistDeleteBtn = document.getElementById("custom-playlist-delete");
// Rename Playlist Modal Elements
const renamePlaylistModal = document.getElementById("rename-playlist-modal");
const renamePlaylistForm = document.getElementById("rename-playlist-form");
const renamePlaylistNameInput = document.getElementById("rename-playlist-name");
const renamePlaylistError = document.getElementById("rename-playlist-error");
const closeRenameModal = document.getElementById("close-rename-modal");
const cancelRenameBtn = document.getElementById("cancel-rename");

// Open Rename Playlist Modal
customPlaylistRenameBtn.addEventListener("click", () => {

    if (!currentCustomPlaylistId) return;

    const playlist = customPlaylists.find(
        item => item.id === currentCustomPlaylistId
    );

    if (!playlist) return;

    renamePlaylistNameInput.value = playlist.name;

    renamePlaylistError.hidden = true;

    renamePlaylistModal.showModal();

});
// Save Renamed Playlist
renamePlaylistForm.addEventListener("submit", (event) => {

    event.preventDefault();

    if (!currentCustomPlaylistId) return;

    const playlist = customPlaylists.find(
        item => item.id === currentCustomPlaylistId
    );

    if (!playlist) return;

    const newName = renamePlaylistNameInput.value.trim();

    if (!newName) {

        renamePlaylistError.textContent = "Playlist name cannot be empty.";
        renamePlaylistError.hidden = false;

        return;

    }

    const duplicatePlaylist = customPlaylists.some(
        item =>
            item.id !== playlist.id &&
            item.name.toLowerCase() === newName.toLowerCase()
    );

    if (duplicatePlaylist) {

        renamePlaylistError.textContent = "A playlist with this name already exists.";
        renamePlaylistError.hidden = false;

        return;

    }

    playlist.name = newName;

    saveCustomPlaylists();

    renderCustomPlaylistsSidebar();

    openCustomPlaylist(playlist.id);

    renamePlaylistModal.close();

});
// Close Rename Modal
closeRenameModal.addEventListener("click", () => {

    renamePlaylistModal.close();

});


// Cancel Rename
cancelRenameBtn.addEventListener("click", () => {

    renamePlaylistModal.close();

});

// =====================================
// DELETE CUSTOM PLAYLIST
// =====================================

// Get Delete Modal Elements
const deletePlaylistModal = document.getElementById("delete-playlist-modal");
const closeDeleteModal = document.getElementById("close-delete-modal");
const cancelDeleteBtn = document.getElementById("cancel-delete");
const confirmDeleteBtn = document.getElementById("confirm-delete");

// Open Delete Confirmation Modal
customPlaylistDeleteBtn.addEventListener("click", () => {

    if (!currentCustomPlaylistId) return;

    deletePlaylistModal.showModal();

});

// Close Delete Modal
closeDeleteModal.addEventListener("click", () => {

    deletePlaylistModal.close();

});

// Cancel Delete
cancelDeleteBtn.addEventListener("click", () => {

    deletePlaylistModal.close();

});

// Confirm Delete
confirmDeleteBtn.addEventListener("click", () => {

    if (!currentCustomPlaylistId) return;

    customPlaylists = customPlaylists.filter(
        playlist => playlist.id !== currentCustomPlaylistId
    );

    saveCustomPlaylists();

    renderCustomPlaylistsSidebar();

    currentCustomPlaylistId = null;

    document.getElementById("custom-playlist-view").hidden = true;

    deletePlaylistModal.close();

    document.getElementById("playlist").scrollIntoView({
        behavior: "smooth"
    });

});

customPlaylistAddBtn.addEventListener("click", () => {

    if (!currentCustomPlaylistId) return;

    const playlist = customPlaylists.find(
        item => item.id === currentCustomPlaylistId
    );

    if (!playlist) return;

    editingPlaylistId = playlist.id;
    createPlaylistModal.querySelector(".modal-header h2").innerHTML =
        'Edit Playlist';

    createPlaylistForm.querySelector('button[type="submit"]').textContent =
        "Save Changes";

    selectedPlaylistSongIds = new Set(
        playlist.songIds.map(String)
    );

    playlistNameInput.value = playlist.name;
    playlistNameInput.readOnly = true;

    playlistError.hidden = true;
    playlistSongSearch.value = "";

    renderPlaylistSongSelection();

    createPlaylistModal.showModal();

});


// Close Modal
closePlaylistModal.addEventListener("click", () => {

    createPlaylistModal.close();

});


// Create or Update Playlist
createPlaylistForm.addEventListener("submit", (event) => {

    event.preventDefault();

    // UPDATE EXISTING PLAYLIST
    if (editingPlaylistId) {

        const playlist = customPlaylists.find(
            item => item.id === editingPlaylistId
        );

        if (!playlist) return;

        playlist.songIds = Array.from(
            selectedPlaylistSongIds
        ).map(Number);

        saveCustomPlaylists();

        openCustomPlaylist(editingPlaylistId);

        editingPlaylistId = null;
        playlistNameInput.readOnly = false;

        createPlaylistModal.close();

        return;

    }


    // CREATE NEW PLAYLIST
    const playlistName = playlistNameInput.value.trim();

    if (!playlistName) {

        playlistError.textContent = "Please enter a playlist name.";
        playlistError.hidden = false;

        return;

    }

    const duplicatePlaylist = customPlaylists.some(
        playlist => playlist.name.toLowerCase() === playlistName.toLowerCase()
    );

    if (duplicatePlaylist) {

        playlistError.textContent = "This playlist name already exists.";
        playlistError.hidden = false;

        return;

    }

    const newPlaylist = {

        id: Date.now().toString(),
        name: playlistName,
        songIds: Array.from(selectedPlaylistSongIds).map(Number)

    };

    customPlaylists.push(newPlaylist);

    saveCustomPlaylists();

    renderCustomPlaylistsSidebar();

    createPlaylistModal.close();

});
// =====================================
// 2. PLAYER ELEMENTS
// =====================================

const audioPlayer = document.getElementById("audio-player");

const playerArtwork = document.getElementById("player-artwork");
const playerTitle = document.getElementById("player-title");
const playerArtist = document.getElementById("player-artist");

const playPauseBtn = document.getElementById("play-pause-btn");
const previousBtn = document.getElementById("previous-btn");
const nextBtn = document.getElementById("next-btn");

const progressBar = document.getElementById("progress-bar");
const currentTime = document.getElementById("current-time");
const duration = document.getElementById("duration");

const volumeControl = document.getElementById("volume-control");
const muteBtn = document.getElementById("mute-btn");

const shuffleBtn = document.getElementById("shuffle-btn");
const repeatBtn = document.getElementById("repeat-btn");
const shuffleMessage = document.getElementById("shuffle-message");
const expandedShuffleMessage = document.getElementById("expanded-shuffle-message");

const expandedRepeatBtn = document.getElementById("expanded-repeat-btn");

const repeatMessage = document.getElementById("repeat-message");
const expandedRepeatMessage = document.getElementById("expanded-repeat-message");

const likeBtn = document.getElementById("like-track");
// =====================================
// EXPANDED PLAYER ELEMENTS
// =====================================

const expandedPlayer = document.getElementById("expanded-player");
const closeExpandedPlayer = document.getElementById("close-expanded-player");

const expandedArtwork = document.getElementById("expanded-player-artwork");
const expandedTitle = document.getElementById("expanded-player-title");
const expandedArtist = document.getElementById("expanded-player-artist");

const expandedPlayPauseBtn = document.getElementById("expanded-play-pause-btn");
const expandedPreviousBtn = document.getElementById("expanded-previous-btn");
const expandedNextBtn = document.getElementById("expanded-next-btn");

const expandedShuffleBtn = document.getElementById("expanded-shuffle-btn");

const expandedProgressBar = document.getElementById("expanded-progress-bar");
const expandedCurrentTime = document.getElementById("expanded-current-time");
const expandedDuration = document.getElementById("expanded-duration");

const expandedMuteBtn = document.getElementById("expanded-mute-btn");
const expandedVolumeControl = document.getElementById("expanded-volume-control");

const playlistTracks = document.getElementById("playlist-tracks");
const viewAllSongsBtn = document.getElementById("view-all-songs");
const favouriteTracks = document.getElementById("favourite-tracks");
const recentlyPlayedTracks = document.getElementById("recently-played-tracks");
const albumCards = document.querySelectorAll(".album-card");
const searchInput = document.getElementById("music-search");
const searchResultsSection = document.getElementById("search-results-section");
const searchResultsList = document.getElementById("search-results-list");
const searchResultsCount = document.getElementById("search-results-count");
// =====================================
// MOBILE MENU
// =====================================

const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const sidebar = document.querySelector(".sidebar");
const sidebarOverlay = document.getElementById("sidebar-overlay");
const mobileSidebarClose = document.querySelector(".mobile-sidebar-close");

mobileMenuBtn.addEventListener("click", () => {

    sidebar.classList.toggle("open");
    sidebarOverlay.classList.toggle("active", sidebar.classList.contains("open"));

    const isOpen = sidebar.classList.contains("open");

    mobileMenuBtn.setAttribute("aria-expanded", isOpen);

    mobileMenuBtn.setAttribute(
        "aria-label",
        isOpen ? "Close menu" : "Open menu"
    );



});
mobileSidebarClose.addEventListener("click", () => {

    sidebar.classList.remove("open");
    sidebarOverlay.classList.remove("active");

    mobileMenuBtn.setAttribute("aria-expanded", "false");

    mobileMenuBtn.setAttribute("aria-label", "Open menu");

});

sidebarOverlay.addEventListener("click", () => {

    sidebar.classList.remove("open");
    sidebarOverlay.classList.remove("active");

    mobileMenuBtn.setAttribute("aria-expanded", "false");
    mobileMenuBtn.setAttribute("aria-label", "Open menu");

});
// Close sidebar after selecting any navigation link

sidebar.addEventListener("click", (event) => {

    const link = event.target.closest("a");

    if (!link) return;

    sidebar.classList.remove("open");
    sidebarOverlay.classList.remove("active");

    mobileMenuBtn.setAttribute("aria-expanded", "false");
    mobileMenuBtn.setAttribute("aria-label", "Open menu");

});

// Close mobile menu when clicking outside

document.addEventListener("click", (event) => {

    const isOpen = sidebar.classList.contains("open");
    const clickedInsideSidebar = sidebar.contains(event.target);
    const clickedMenuButton = mobileMenuBtn.contains(event.target);

    if (isOpen && !clickedInsideSidebar && !clickedMenuButton) {

        sidebar.classList.remove("open");

        mobileMenuBtn.textContent = "☰";
        mobileMenuBtn.setAttribute("aria-expanded", "false");
        mobileMenuBtn.setAttribute("aria-label", "Open menu");

    }

});

// Close mobile menu using Escape key

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape" && sidebar.classList.contains("open")) {

        sidebar.classList.remove("open");

        mobileMenuBtn.textContent = "☰";
        mobileMenuBtn.setAttribute("aria-expanded", "false");
        mobileMenuBtn.setAttribute("aria-label", "Open menu");

    }

});

// =====================================
// DESKTOP SIDEBAR SEARCH
// =====================================

const desktopSearchLink = document.querySelector(
    '.sidebar-nav a[href="#search"]'
);

const musicSearch = document.getElementById("music-search");

desktopSearchLink.addEventListener("click", (event) => {

    event.preventDefault();

    const searchPosition =
        document.getElementById("search").getBoundingClientRect().top +
        window.scrollY;

    window.scrollTo({
        top: searchPosition - 40,
        behavior: "smooth"
    });

    setTimeout(() => {
        musicSearch.focus();
    }, 500);

});

// =====================================
// MOBILE BOTTOM NAV — SEARCH
// =====================================

const mobileSearchLink = document.querySelector(
    '.mobile-nav a[href="#search"]'
);

mobileSearchLink.addEventListener("click", (event) => {

    event.preventDefault();

    const searchPosition =
        document.getElementById("search").getBoundingClientRect().top +
        window.scrollY;

    window.scrollTo({
        top: searchPosition - 40,
        behavior: "smooth"
    });

    setTimeout(() => {
        musicSearch.focus();
    }, 500);

});

// =====================================
// 3. PLAYER STATE
// =====================================

let currentSongIndex = 0;

let isPlaying = false;
let isShuffle = false;
let isMuted = false;
let activeAlbumSongs = null;
let repeatMode = "off";

// =====================================
// FAVOURITE TRACKS
// =====================================

// Load saved favourites from browser storage
function getSavedFavourites() {
    try {
        const saved = JSON.parse(
            localStorage.getItem("lyre-favourites")
        ) || [];

        return saved.filter(id =>
            songs.some(song => song.id === id)
        );

    } catch {
        return [];
    }
}

let favourites = getSavedFavourites();

// Update the favourite heart
function updateLikeButton() {
    const currentSong = songs[currentSongIndex];
    const isFavourite = favourites.includes(currentSong.id);

    likeBtn.textContent = isFavourite ? "♥" : "♡";
    likeBtn.classList.toggle("is-favourite", isFavourite);

    likeBtn.setAttribute(
        "aria-label",
        isFavourite ? "Remove from favourites" : "Add to favourites"
    );
}

// Add or remove a favourite
function toggleFavourite() {
    const currentSong = songs[currentSongIndex];

    if (favourites.includes(currentSong.id)) {
        favourites = favourites.filter(id => id !== currentSong.id);
    } else {
        favourites.push(currentSong.id);
    }

    localStorage.setItem(
        "lyre-favourites",
        JSON.stringify(favourites)
    );

    updateLikeButton();
    renderFavourites();

    console.log("Favourite tracks:", favourites);
}

likeBtn.addEventListener("click", toggleFavourite);

// =====================================
// RECENTLY PLAYED
// =====================================

function getSavedRecentlyPlayed() {
    try {
        const saved = JSON.parse(
            localStorage.getItem("lyre-recently-played")
        ) || [];

        return saved.filter(id =>
            songs.some(song => song.id === id)
        );

    } catch {
        return [];
    }
}

let recentlyPlayed = getSavedRecentlyPlayed();

let previousVolume = 0.7;

// Set initial volume
audioPlayer.volume = 0.7;
// =====================================
// 4. LOAD SONG
// =====================================

function loadSong(index) {

    const song = songs[index];

    if (!song) return;

    currentSongIndex = index;

    audioPlayer.src = song.src;

    playerTitle.textContent = song.title;
    playerArtist.textContent = song.artist;

    playerArtwork.src = song.artwork;
    // Update expanded player details
    expandedArtwork.src = playerArtwork.src;
    expandedTitle.textContent = playerTitle.textContent;
    expandedArtist.textContent = playerArtist.textContent;

    progressBar.value = 0;
    currentTime.textContent = "0:00";
    duration.textContent = "0:00";

    audioPlayer.load();
    updateLikeButton();
}
// =====================================
// 5. PLAY AND PAUSE
// =====================================

function playSong() {

    audioPlayer.play()
        .then(() => {
            isPlaying = true;

            playPauseBtn.textContent = "Ⅱ";
            playPauseBtn.setAttribute("aria-label", "Pause");

            // Update Recently Played
            const currentSong = songs[currentSongIndex];

            recentlyPlayed = recentlyPlayed.filter(
                id => id !== currentSong.id
            );

            recentlyPlayed.unshift(currentSong.id);

            // Keep only the latest 20 songs
            recentlyPlayed = recentlyPlayed.slice(0, 20);

            // Save listening history
            localStorage.setItem(
                "lyre-recently-played",
                JSON.stringify(recentlyPlayed)
            );
            renderRecentlyPlayed();
        })
        .catch(error => {
            console.error("Unable to play audio:", error);
        });
}


function pauseSong() {

    audioPlayer.pause();

    isPlaying = false;

    playPauseBtn.textContent = "▶";
    playPauseBtn.setAttribute("aria-label", "Play");
}


function togglePlayPause() {

    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }

}
// =====================================
// 6. NEXT AND PREVIOUS TRACKS
// =====================================

function nextSong() {

    const currentQueue = activeAlbumSongs || songs;

    if (isShuffle) {

        let randomIndex;

        do {
            randomIndex = Math.floor(Math.random() * currentQueue.length);
        } while (
            currentQueue.length > 1 &&
            currentQueue[randomIndex].id === songs[currentSongIndex].id
        );

        const nextSong = currentQueue[randomIndex];

        currentSongIndex = songs.findIndex(
            song => song.id === nextSong.id
        );

    } else {

        const currentPosition = currentQueue.findIndex(
            song => song.id === songs[currentSongIndex].id
        );

        const nextPosition = (currentPosition + 1) % currentQueue.length;

        currentSongIndex = songs.findIndex(
            song => song.id === currentQueue[nextPosition].id
        );

    }

    loadSong(currentSongIndex);
    playSong();
}


function previousSong() {

    // Restart current song if it has played for more than 3 seconds
    if (audioPlayer.currentTime > 3) {
        audioPlayer.currentTime = 0;
        return;
    }

    const currentQueue = activeAlbumSongs || songs;

    const currentPosition = currentQueue.findIndex(
        song => song.id === songs[currentSongIndex].id
    );

    const previousPosition =
        (currentPosition - 1 + currentQueue.length) % currentQueue.length;

    currentSongIndex = songs.findIndex(
        song => song.id === currentQueue[previousPosition].id
    );

    loadSong(currentSongIndex);
    playSong();
}
// =====================================
// 7. FORMAT TIME
// =====================================

function formatTime(time) {

    if (!Number.isFinite(time)) {
        return "0:00";
    }

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${String(seconds).padStart(2, "0")}`;
}
// =====================================
// 8. SONG PROGRESS
// =====================================

// Update progress while the song plays
audioPlayer.addEventListener("timeupdate", () => {

    if (!audioPlayer.duration) return;

    const progress =
        (audioPlayer.currentTime / audioPlayer.duration) * 100;

    progressBar.value = progress;

    currentTime.textContent =
        formatTime(audioPlayer.currentTime);

    duration.textContent =
        formatTime(audioPlayer.duration);

});


// Allow users to seek through a song
progressBar.addEventListener("input", () => {

    if (!audioPlayer.duration) return;

    const seekTime =
        (progressBar.value / 100) * audioPlayer.duration;

    audioPlayer.currentTime = seekTime;

});
// =====================================
// 9. VOLUME CONTROL
// =====================================

volumeControl.addEventListener("input", () => {

    const volume = Number(volumeControl.value) / 100;

    audioPlayer.volume = volume;

    isMuted = volume === 0;

    muteBtn.textContent = isMuted ? "🔇" : "🔊";

});


muteBtn.addEventListener("click", () => {

    if (isMuted) {

        audioPlayer.volume = previousVolume;
        volumeControl.value = previousVolume * 100;

        isMuted = false;

        muteBtn.textContent = "🔊";

    } else {

        previousVolume = audioPlayer.volume || 0.7;

        audioPlayer.volume = 0;
        volumeControl.value = 0;

        isMuted = true;

        muteBtn.textContent = "🔇";
    }

});
// =====================================
// 10. SHUFFLE AND REPEAT
// =====================================

// Shared Shuffle Function
function toggleShuffle(messageElement) {

    isShuffle = !isShuffle;

    document.querySelectorAll("#shuffle-btn, #expanded-shuffle-btn")
        .forEach(button => {
            button.classList.toggle("active", isShuffle);
        });

    const message = isShuffle ? "Shuffle on" : "Shuffle off";

    showRepeatMessage(messageElement, message);

}
// Main Player Shuffle
shuffleBtn.addEventListener("click", () => {
    toggleShuffle(shuffleMessage);
});


// Shared Repeat Function
// =====================================
// REPEAT STATUS MESSAGE
// =====================================

function showRepeatMessage(element, message) {

    element.textContent = message;
    element.classList.add("show");

    clearTimeout(element.messageTimer);

    element.messageTimer = setTimeout(() => {
        element.classList.remove("show");
    }, 1000);
}


// =====================================
// SHARED REPEAT FUNCTION
// =====================================

function toggleRepeat(messageElement) {

    if (repeatMode === "off") {
        repeatMode = "all";
    } else if (repeatMode === "all") {
        repeatMode = "one";
    } else {
        repeatMode = "off";
    }

    [repeatBtn, expandedRepeatBtn].forEach(button => {
        button.classList.toggle("active", repeatMode !== "off");
        button.title = `Repeat: ${repeatMode}`;
        button.setAttribute("aria-label", `Repeat ${repeatMode}`);
    });

    const messages = {
        all: "Playlist looping",
        one: "Track looping",
        off: "Loop turned off"
    };

    showRepeatMessage(messageElement, messages[repeatMode]);
}

// Main Player Repeat
repeatBtn.addEventListener("click", () => {
    toggleRepeat(repeatMessage);
});

// =====================================
// 11. AUTOMATIC PLAYBACK
// =====================================

audioPlayer.addEventListener("ended", () => {

    // Repeat the current track
    if (repeatMode === "one") {
        audioPlayer.currentTime = 0;
        playSong();
        return;
    }

    const currentQueue = activeAlbumSongs || songs;

    // Stop at the end when Repeat is OFF and Shuffle is OFF
    const currentPosition = currentQueue.findIndex(
        song => song.id === songs[currentSongIndex].id
    );

    if (
        repeatMode === "off" &&
        !isShuffle &&
        currentPosition === currentQueue.length - 1
    ) {
        isPlaying = false;
        playPauseBtn.textContent = "▶";
        playPauseBtn.setAttribute("aria-label", "Play");
        return;
    }

    // Continue to another track
    nextSong();

});
// =====================================
// 12. PLAYER EVENT LISTENERS
// =====================================

playPauseBtn.addEventListener("click", togglePlayPause);

nextBtn.addEventListener("click", nextSong);

previousBtn.addEventListener("click", previousSong);
audioPlayer.addEventListener("play", () => {
    isPlaying = true;
    playPauseBtn.textContent = "Ⅱ";
    playPauseBtn.setAttribute("aria-label", "Pause");
});

audioPlayer.addEventListener("pause", () => {
    isPlaying = false;
    playPauseBtn.textContent = "▶";
    playPauseBtn.setAttribute("aria-label", "Play");
});
// =====================================
// ALBUM SONGS
// =====================================

function getAlbumSongs(albumName) {

    return songs.filter(song =>
        song.album === albumName
    );

}
// =====================================
// 13. RENDER PLAYLIST
// =====================================

function renderPlaylist(trackList = songs) {

    playlistTracks.innerHTML = trackList.map(song => {

        const originalIndex = songs.findIndex(
            track => track.id === song.id
        );

        return `
            <div class="playlist-track" data-index="${originalIndex}">

                <span class="track-number">
                    ${String(originalIndex + 1).padStart(2, "0")}
                </span>

                <div class="playlist-track-info">
                    <img src="${song.artwork}" alt="${song.title} artwork">

                    <div>
                        <h4>${song.title}</h4>
                        <p>${song.artist}</p>
                    </div>
                </div>

                <span class="track-album">${song.album}</span>

                <span class="track-date">${song.dateAdded}</span>

                <span class="track-duration">--:--</span>

            </div>
        `;

    }).join("");

    loadSongDurations();

}
// =====================================
// LOAD SONG DURATIONS
// =====================================

function loadSongDurations() {

    const playlistItems = document.querySelectorAll(".playlist-track");

    playlistItems.forEach(track => {

        const songIndex = Number(track.dataset.index);
        const song = songs[songIndex];

        if (!song) return;

        const audio = new Audio();

        audio.preload = "metadata";

        audio.addEventListener("loadedmetadata", () => {

            const durationElement = track.querySelector(".track-duration");

            if (!durationElement || !Number.isFinite(audio.duration)) return;

            durationElement.textContent = formatTime(audio.duration);

        });

        audio.src = song.src;

    });

}
// =====================================
// RENDER RECENTLY PLAYED
// =====================================

function renderRecentlyPlayed() {

    recentlyPlayedTracks.innerHTML = "";

    if (recentlyPlayed.length === 0) {
        recentlyPlayedTracks.innerHTML = `
            <p class="no-results">
                No recently played songs yet.
                Start listening to see your history here.
            </p>
        `;
        return;
    }

    recentlyPlayed.forEach((songId, index) => {

        const song = songs.find(item => item.id === songId);

        if (!song) return;

        const originalIndex = songs.findIndex(
            item => item.id === songId
        );

        const trackElement = document.createElement("div");
        trackElement.className = "playlist-track";
        trackElement.dataset.index = originalIndex;

        trackElement.innerHTML = `
            <span class="track-number">
    ${String(originalIndex + 1).padStart(2, "0")}
</span>
            <img src="${song.artwork}" alt="${song.title}"
                class="track-artwork">

            <div class="track-info">
                <h4>${song.title}</h4>
                <p>${song.artist}</p>
            </div>

            <span class="track-category">${song.category}</span>
            <span class="track-duration">--:--</span>
        `;

        recentlyPlayedTracks.appendChild(trackElement);

    });

    loadSongDurations();
}
// =====================================
// RENDER FAVOURITE TRACKS
// =====================================

function renderFavourites() {
    favouriteTracks.innerHTML = "";

    const favouriteSongs = songs.filter(song =>
        favourites.includes(song.id)
    );

    if (favouriteSongs.length === 0) {
        favouriteTracks.innerHTML = `
            <p class="no-results">
                No favourite tracks yet. Tap the ♡ button
                while listening to save a song here.
            </p>
        `;
        return;
    }

    favouriteSongs.forEach(song => {
        const originalIndex = songs.findIndex(
            item => item.id === song.id
        );

        const trackElement = document.createElement("div");
        trackElement.className = "playlist-track";
        trackElement.dataset.index = originalIndex;

        trackElement.innerHTML = `
            <span class="track-number">
                ${String(originalIndex + 1).padStart(2, "0")}
            </span>

            <img src="${song.artwork}" alt="${song.title}"
                class="track-artwork">

            <div class="track-info">
                <h4>${song.title}</h4>
                <p>${song.artist}</p>
            </div>

            <span class="track-category">${song.category}</span>
            <span class="track-duration">--:--</span>
        `;

        favouriteTracks.appendChild(trackElement);
    });
}

// =====================================
// MUSIC SEARCH
// =====================================

function searchSongs() {
    const searchTerm = searchInput.value.toLowerCase().trim();

    // Hide results when the search box is empty
    if (searchTerm === "") {
        searchResultsSection.hidden = true;
        searchResultsList.innerHTML = "";
        return;
    }

    const filteredSongs = songs.filter(song =>
        song.title.toLowerCase().includes(searchTerm) ||
        song.artist.toLowerCase().includes(searchTerm) ||
        song.category.toLowerCase().includes(searchTerm)
    );

    searchResultsSection.hidden = false;
    searchResultsList.innerHTML = "";

    searchResultsCount.textContent =
        `${filteredSongs.length} songs found`;

    if (filteredSongs.length === 0) {
        searchResultsList.innerHTML = `
            <p class="no-results">
                No songs found. Try another search.
            </p>
        `;
        return;
    }

    filteredSongs.forEach(song => {
        const originalIndex = songs.findIndex(
            item => item.id === song.id
        );

        const trackElement = document.createElement("div");
        trackElement.className = "playlist-track";
        trackElement.dataset.index = originalIndex;

        trackElement.innerHTML = `
            <span class="track-number">
                ${String(originalIndex + 1).padStart(2, "0")}
            </span>

            <img src="${song.artwork}" alt="${song.title}"
                class="track-artwork">

            <div class="track-info">
                <h4>${song.title}</h4>
                <p>${song.artist}</p>
            </div>

            <span class="track-category">${song.category}</span>
            <span class="track-duration">--:--</span>
        `;

        searchResultsList.appendChild(trackElement);
    });

    loadSongDurations();

}

searchInput.addEventListener("input", () => {
    console.log("Search triggered:", searchInput.value);
    searchSongs();
});


// Select a song from the playlist
playlistTracks.addEventListener("click", (event) => {

    const selectedTrack = event.target.closest(".playlist-track");

    if (!selectedTrack) return;

    const index = Number(selectedTrack.dataset.index);

    loadSong(index);
    playSong();

});

searchResultsList.addEventListener("click", (event) => {
    const trackElement = event.target.closest(".playlist-track");

    if (!trackElement) return;

    const index = Number(trackElement.dataset.index);

    loadSong(index);
    playSong();
});
favouriteTracks.addEventListener("click", (event) => {
    const trackElement = event.target.closest(".playlist-track");

    if (!trackElement) return;

    const index = Number(trackElement.dataset.index);

    loadSong(index);
    playSong();
});
recentlyPlayedTracks.addEventListener("click", (event) => {

    const trackElement = event.target.closest(".playlist-track");

    if (!trackElement) return;

    const index = Number(trackElement.dataset.index);

    if (Number.isNaN(index)) return;

    loadSong(index);
    playSong();

});
// =====================================
// ALBUM CARD CLICK EVENTS
// =====================================

albumCards.forEach(albumCard => {

    albumCard.addEventListener("click", (event) => {

        if (event.target.closest(".album-play-btn")) return;

        const albumName = albumCard.dataset.album;

        const albumSongs = getAlbumSongs(albumName);

        renderPlaylist(albumSongs);

        document.querySelector("#playlist").scrollIntoView({
            behavior: "smooth"
        });

    });

});
// =====================================
// ALBUM PLAY BUTTON EVENTS
// =====================================

albumCards.forEach(albumCard => {

    const albumPlayBtn = albumCard.querySelector(".album-play-btn");

    albumPlayBtn.addEventListener("click", (event) => {

        event.stopPropagation();

        const albumName = albumCard.dataset.album;

        activeAlbumSongs = getAlbumSongs(albumName);

        if (activeAlbumSongs.length === 0) return;

        const firstSong = activeAlbumSongs[0];

        currentSongIndex = songs.findIndex(
            song => song.id === firstSong.id
        );

        renderPlaylist(activeAlbumSongs);

        loadSong(currentSongIndex);
        playSong();

    });

});
// =====================================
// VIEW ALL SONGS BUTTON
// =====================================

viewAllSongsBtn.addEventListener("click", () => {

    activeAlbumSongs = null;

    renderPlaylist();

    document.getElementById("playlist").scrollIntoView({
        behavior: "smooth"
    });

});
// =====================================
// FEATURED SECTION BUTTONS
// =====================================

// Listen Now — Play Featured Album
const featuredPlayBtn = document.getElementById("featured-play");

featuredPlayBtn.addEventListener("click", () => {

    activeAlbumSongs = getAlbumSongs("The Other Side");

    if (activeAlbumSongs.length === 0) return;

    const firstSong = activeAlbumSongs[0];

    currentSongIndex = songs.findIndex(
        song => song.id === firstSong.id
    );

    renderPlaylist(activeAlbumSongs);

    loadSong(currentSongIndex);
    playSong();

});

// Explore Collection — Scroll to Albums
const featuredExploreBtn = document.getElementById("featured-explore");

featuredExploreBtn.addEventListener("click", () => {

    document.getElementById("discover").scrollIntoView({
        behavior: "smooth"
    });

});
// =====================================
// CATEGORY FILTERS
// =====================================

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active state from all buttons
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Activate selected button
        button.classList.add("active");

        // Get selected category
        const selectedCategory = button.dataset.category;

        // Filter songs
        const filteredSongs = selectedCategory === "all"
            ? songs
            : songs.filter(song => song.category === selectedCategory);

        // Display filtered songs
        activeAlbumSongs = null;
        renderPlaylist(filteredSongs);

    });

});

// =====================================
// 14. TRACK DURATION
// =====================================

audioPlayer.addEventListener("loadedmetadata", () => {

    const songDuration = formatTime(audioPlayer.duration);

    duration.textContent = songDuration;

    const currentTrack = playlistTracks.querySelector(
        `[data-index="${currentSongIndex}"]`
    );

    if (currentTrack) {
        currentTrack.querySelector(".track-duration").textContent =
            songDuration;
    }

});
// =====================================
// 15. INITIALIZE MUSIC PLAYER
// =====================================

function initializePlayer() {

    // Display all 20 tracks
    renderPlaylist();
    renderFavourites();
    renderRecentlyPlayed();
    // Load the first track without autoplay
    loadSong(0);

    // Set initial volume
    audioPlayer.volume = 0.7;
    volumeControl.value = 70;
    // Load saved custom playlists in sidebar
    renderCustomPlaylistsSidebar();
    console.log("LYRÉ Music Player initialized successfully!");
}


// Start the music player
initializePlayer();

// =====================================
// OPEN AND CLOSE EXPANDED PLAYER
// =====================================

function openExpandedPlayer() {

    expandedArtwork.src = playerArtwork.src;
    expandedTitle.textContent = playerTitle.textContent;
    expandedArtist.textContent = playerArtist.textContent;

    expandedPlayer.hidden = false;
    document.body.style.overflow = "hidden";

    // Sync Shuffle and Repeat button states
    expandedShuffleBtn.classList.toggle("active", isShuffle);

    expandedRepeatBtn.classList.toggle(
        "active",
        repeatMode !== "off"
    );

    expandedRepeatBtn.title = `Repeat: ${repeatMode}`;
    expandedRepeatBtn.setAttribute(
        "aria-label",
        `Repeat ${repeatMode}`
    );

}

/* =========================================
   MOBILE — PULL DOWN TO CLOSE PLAYER
========================================= */

let touchStartY = 0;
let touchStartX = 0;
let currentDragY = 0;
let isDraggingPlayer = false;
let closeAnimationTimer = null;


// Close expanded player
function closeExpandedPlayerView() {

    // Desktop: instant closing
    if (!window.matchMedia("(max-width: 600px)").matches) {
        expandedPlayer.hidden = true;
        document.body.style.overflow = "";
        return;
    }

    clearTimeout(closeAnimationTimer);

    expandedPlayer.style.transition =
        "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)";

    expandedPlayer.style.transform = "translateY(100%)";

    closeAnimationTimer = setTimeout(() => {

        expandedPlayer.hidden = true;

        expandedPlayer.style.transition = "";
        expandedPlayer.style.transform = "";

        document.body.style.overflow = "";

    }, 350);
}


// Start dragging
expandedPlayer.addEventListener("touchstart", (event) => {

    if (!window.matchMedia("(max-width: 600px)").matches) return;

    if (event.target.closest("button, input")) return;

    if (expandedPlayer.scrollTop > 5) return;

    clearTimeout(closeAnimationTimer);

    touchStartY = event.touches[0].clientY;
    touchStartX = event.touches[0].clientX;

    currentDragY = 0;
    isDraggingPlayer = true;

    expandedPlayer.style.transition = "none";

}, { passive: true });


// Make player follow finger
expandedPlayer.addEventListener("touchmove", (event) => {

    if (!isDraggingPlayer) return;

    const currentY = event.touches[0].clientY;
    const currentX = event.touches[0].clientX;

    const deltaY = currentY - touchStartY;
    const deltaX = currentX - touchStartX;

    // Only allow downward vertical dragging
    if (deltaY > 0 && Math.abs(deltaX) < 60) {

        event.preventDefault();

        currentDragY = deltaY;

        expandedPlayer.style.transform =
            `translateY(${currentDragY}px)`;
    }

}, { passive: false });


// Release finger
expandedPlayer.addEventListener("touchend", () => {

    if (!isDraggingPlayer) return;

    isDraggingPlayer = false;

    if (currentDragY > 120) {

        closeExpandedPlayerView();

    } else {

        // Smoothly return to original position
        expandedPlayer.style.transition =
            "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)";

        expandedPlayer.style.transform = "translateY(0)";

        setTimeout(() => {
            expandedPlayer.style.transition = "";
            expandedPlayer.style.transform = "";
        }, 400);
    }

    currentDragY = 0;

}, { passive: true });


// Handle interrupted touch
expandedPlayer.addEventListener("touchcancel", () => {

    if (!isDraggingPlayer) return;

    isDraggingPlayer = false;
    currentDragY = 0;

    expandedPlayer.style.transition =
        "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)";

    expandedPlayer.style.transform = "translateY(0)";

    setTimeout(() => {
        expandedPlayer.style.transition = "";
        expandedPlayer.style.transform = "";
    }, 400);

}, { passive: true });


// Expand button
document.getElementById("expand-player").addEventListener("click", openExpandedPlayer);

// Click anywhere on the bottom player bar
document.querySelector(".player-bar").addEventListener("click", (event) => {

    // Ignore clicks on interactive controls
    if (event.target.closest("button, input")) return;

    openExpandedPlayer();
});

// Close / minimize button
closeExpandedPlayer.addEventListener("click", closeExpandedPlayerView);

// Close with Escape key
document.addEventListener("keydown", (event) => {

    if (event.key === "Escape" && !expandedPlayer.hidden) {
        closeExpandedPlayerView();
    }

});

// =====================================
// EXPANDED PLAYER CONTROLS
// =====================================

// Play / Pause
expandedPlayPauseBtn.addEventListener("click", togglePlayPause);

// Previous / Next
expandedPreviousBtn.addEventListener("click", previousSong);
expandedNextBtn.addEventListener("click", nextSong);

// Expanded Player Shuffle
expandedShuffleBtn.addEventListener("click", () => {
    toggleShuffle(expandedShuffleMessage);
});

// Expanded Player Repeat
expandedRepeatBtn.addEventListener("click", () => {
    toggleRepeat(expandedRepeatMessage);
});

// Mute / Unmute
expandedMuteBtn.addEventListener("click", () => {
    muteBtn.click();
});

// =====================================
// SYNC EXPANDED PLAYER WITH AUDIO
// =====================================

// Format song time
function formatExpandedTime(time) {

    if (!Number.isFinite(time)) return "0:00";

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${String(seconds).padStart(2, "0")}`;
}


// Update expanded player while song plays
audioPlayer.addEventListener("timeupdate", () => {

    const progress = audioPlayer.duration
        ? (audioPlayer.currentTime / audioPlayer.duration) * 100
        : 0;

    expandedProgressBar.value = progress;

    expandedCurrentTime.textContent =
        formatExpandedTime(audioPlayer.currentTime);

    expandedDuration.textContent =
        formatExpandedTime(audioPlayer.duration);

});


// Seek using expanded progress bar
expandedProgressBar.addEventListener("input", () => {

    if (Number.isFinite(audioPlayer.duration)) {

        audioPlayer.currentTime =
            (expandedProgressBar.value / 100) * audioPlayer.duration;

    }

});


// Sync play / pause icon
audioPlayer.addEventListener("play", () => {

    expandedPlayPauseBtn.textContent = "Ⅱ";
    expandedPlayPauseBtn.setAttribute("aria-label", "Pause");

});

audioPlayer.addEventListener("pause", () => {

    expandedPlayPauseBtn.textContent = "▶";
    expandedPlayPauseBtn.setAttribute("aria-label", "Play");

});


// Sync volume
expandedVolumeControl.addEventListener("input", () => {

    const volume = expandedVolumeControl.value / 100;

    audioPlayer.volume = volume;
    volumeControl.value = expandedVolumeControl.value;

    isMuted = false;
    audioPlayer.muted = false;

    expandedMuteBtn.textContent = "🔊";
    muteBtn.textContent = "🔊";

});


// Sync mute state
audioPlayer.addEventListener("volumechange", () => {

    expandedVolumeControl.value = audioPlayer.muted
        ? 0
        : audioPlayer.volume * 100;

    expandedMuteBtn.textContent =
        audioPlayer.muted || audioPlayer.volume === 0 ? "🔇" : "🔊";

});