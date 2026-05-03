const songs = [
    {
        title: "Pavazha Malli",
        artist: "Sai Abhyankkar",
        src: "https://res.cloudinary.com/dv1mmirzl/video/upload/q_auto/f_auto/v1777814578/SaiAbhyankkar_-_Pavazha_Malli_Music_Video_Kayadu_Lohar_Thejo_Bharathwaj_Think_Indie_zwkuh2.mp3",
        cover: "https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?q=80&w=300&auto=format&fit=crop"
    },
    {
        title: "Kiliye Kiliye",
        artist: "Afrobeat X Kalyani Priyadarshan",
        src: "https://res.cloudinary.com/dv1mmirzl/video/upload/v1777814575/Kiliye_Kiliye_-_Afrobeat_X_Kalyani_Priyadarshan_Video_The_Independeners_Aa_Raathri_S_Janaki_pwywoj.mp3",
        cover: "https://images.unsplash.com/photo-1493225457124-a1a2a5eaebce?q=80&w=300&auto=format&fit=crop"
    },
    {
        title: "Mutta Kalakki",
        artist: "GV Prakash Kumar",
        src: "https://res.cloudinary.com/dv1mmirzl/video/upload/v1777814570/Mutta_Kalakki_Music_Video_Youth_Ken_Karunaas_Suraj_Venjaramoodu_GV_Prakash_Kumar_1_og19ng.mp3",
        cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=300&auto=format&fit=crop"
    }
];

const audio = document.getElementById('audio');
const playPauseBtn = document.getElementById('play-pause');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const progressBar = document.getElementById('progress-bar');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const volumeBar = document.getElementById('volume-bar');
const songList = document.getElementById('song-list');
const coverImage = document.getElementById('cover-image');
const songTitle = document.getElementById('song-title');
const artistName = document.getElementById('artist-name');

let currentSongIndex = 0;
let isPlaying = false;

function loadSong(song) {
    songTitle.textContent = song.title;
    artistName.textContent = song.artist;
    audio.src = song.src;
    coverImage.src = song.cover;
}

function playSong() {
    isPlaying = true;
    playPauseBtn.classList.remove('fa-play-circle');
    playPauseBtn.classList.add('fa-pause-circle');
    audio.play();
}

function pauseSong() {
    isPlaying = false;
    playPauseBtn.classList.remove('fa-pause-circle');
    playPauseBtn.classList.add('fa-play-circle');
    audio.pause();
}

playPauseBtn.addEventListener('click', () => {
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
});

function prevSong() {
    currentSongIndex--;
    if (currentSongIndex < 0) {
        currentSongIndex = songs.length - 1;
    }
    loadSong(songs[currentSongIndex]);
    playSong();
}

function nextSong() {
    currentSongIndex++;
    if (currentSongIndex > songs.length - 1) {
        currentSongIndex = 0;
    }
    loadSong(songs[currentSongIndex]);
    playSong();
}

prevBtn.addEventListener('click', prevSong);
nextBtn.addEventListener('click', nextSong);

function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
}

audio.addEventListener('timeupdate', () => {
    if (audio.duration) {
        const progressPercent = (audio.currentTime / audio.duration) * 100;
        progressBar.value = progressPercent;
        currentTimeEl.textContent = formatTime(audio.currentTime);
        durationEl.textContent = formatTime(audio.duration);
    }
});

audio.addEventListener('loadedmetadata', () => {
    durationEl.textContent = formatTime(audio.duration);
});

progressBar.addEventListener('input', (e) => {
    const time = (e.target.value / 100) * audio.duration;
    audio.currentTime = time;
});

volumeBar.addEventListener('input', (e) => {
    audio.volume = e.target.value / 100;
});

audio.addEventListener('ended', nextSong);

function renderSongList() {
    songList.innerHTML = '';
    songs.forEach((song, index) => {
        const card = document.createElement('div');
        card.classList.add('song-card');
        card.innerHTML = `
            <img src="${song.cover}" alt="${song.title}">
            <h4>${song.title}</h4>
            <p>${song.artist}</p>
        `;
        card.addEventListener('click', () => {
            currentSongIndex = index;
            loadSong(songs[currentSongIndex]);
            playSong();
        });
        songList.appendChild(card);
    });
}

// Initial load
loadSong(songs[currentSongIndex]);
renderSongList();
