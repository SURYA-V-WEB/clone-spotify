const songs = [
    {
        title: "Through The Night",
        artist: "Blue Deer feat. Devyn Rush",
        url: "https://res.cloudinary.com/dbphww84h/video/upload/v1778219298/Through_The_Night_feat._Devyn_Rush_-_Blue_Deer_t7wa0l.mp3",
        cover: "cover_through_the_night.png",
        fallbackCover: "https://placehold.co/300x300/282828/fff?text=Through+The+Night",
        desc: "A rhythmic nighttime vibe."
    },
    {
        title: "Be The One",
        artist: "Lore Vain",
        url: "https://res.cloudinary.com/dbphww84h/video/upload/v1778219295/Be_The_One_-_Lore_Vain_kc4qgp.mp3",
        cover: "cover_be_the_one.png",
        fallbackCover: "https://placehold.co/300x300/282828/fff?text=Be+The+One",
        desc: "Lore Vain's latest vocal track."
    },
    {
        title: "Bad Memory",
        artist: "Blue Deer feat. Devyn Rush",
        url: "https://res.cloudinary.com/dbphww84h/video/upload/v1778219289/Bad_Memory_feat._Devyn_Rush_-_Blue_Deer_zhgfil.mp3",
        cover: "cover_bad_memory.png",
        fallbackCover: "https://placehold.co/300x300/282828/fff?text=Bad+Memory",
        desc: "A deep dive into memories."
    },
    {
        title: "Hawa Hawa",
        artist: "Unknown Artist",
        url: "https://res.cloudinary.com/dbphww84h/video/upload/v1778220261/HAWA_HAWA_nrohy6.mp3",
        cover: "cover_hawa_hawa.png",
        fallbackCover: "https://placehold.co/300x300/282828/fff?text=Hawa+Hawa",
        desc: "A vibrant pop track."
    }
];

const audioPlayer = document.getElementById('audio-player');
const playPauseBtn = document.getElementById('play-pause-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const progressBar = document.getElementById('progress-bar');
const progressContainer = document.getElementById('progress-container');
const currentTimeEl = document.getElementById('current-time');
const totalTimeEl = document.getElementById('total-time');
const volumeBar = document.getElementById('volume-bar');
const volumeContainer = document.getElementById('volume-container');

const currentCover = document.getElementById('current-cover');
const currentTitle = document.getElementById('current-title');
const currentArtist = document.getElementById('current-artist');
const songListEl = document.getElementById('song-list');

let currentSongIndex = 0;
let isPlaying = false;

// Initialize App
function init() {
    renderSongs();
    loadSong(songs[currentSongIndex]);
    
    // Add event listeners for recent cards
    document.querySelectorAll('.recent-card').forEach(card => {
        if(card.dataset.index) {
            card.addEventListener('click', () => {
                const idx = parseInt(card.dataset.index);
                if (currentSongIndex === idx) {
                    togglePlay();
                } else {
                    currentSongIndex = idx;
                    loadSong(songs[currentSongIndex]);
                    playSong();
                }
            });
        }
    });
}

function renderSongs() {
    songListEl.innerHTML = '';
    songs.forEach((song, index) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.innerHTML = `
            <div class="card-image-container">
                <img src="${song.cover}" alt="${song.title}" class="card-image" onerror="this.src='${song.fallbackCover}'">
                <div class="play-btn-large"><i class="fas fa-play"></i></div>
            </div>
            <div class="card-title">${song.title}</div>
            <div class="card-desc">${song.artist}</div>
        `;
        
        card.addEventListener('click', () => {
            if (currentSongIndex === index) {
                togglePlay();
            } else {
                currentSongIndex = index;
                loadSong(songs[currentSongIndex]);
                playSong();
            }
        });
        
        songListEl.appendChild(card);
    });
}

function loadSong(song) {
    audioPlayer.src = song.url;
    currentTitle.textContent = song.title;
    currentArtist.textContent = song.artist;
    currentCover.src = song.cover;
    currentCover.onerror = () => { currentCover.src = song.fallbackCover; };
    
    // Reset play/pause icon state just in case
    if (isPlaying) {
        playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
        updatePlayButtonsInList('<i class="fas fa-pause"></i>');
    } else {
        playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
        updatePlayButtonsInList('<i class="fas fa-play"></i>');
    }
}

function togglePlay() {
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
}

function playSong() {
    isPlaying = true;
    playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
    audioPlayer.play().catch(e => console.error("Error playing audio:", e));
    updatePlayButtonsInList('<i class="fas fa-pause"></i>');
}

function pauseSong() {
    isPlaying = false;
    playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
    audioPlayer.pause();
    updatePlayButtonsInList('<i class="fas fa-play"></i>');
}

function updatePlayButtonsInList(iconHtml) {
    // Optional: Only update the currently active song's icon, but for simplicity, 
    // real Spotify shows pause on the currently playing card and play on others.
    
    // Reset all recent cards
    document.querySelectorAll('.recent-card .play-btn-small').forEach((btn, idx) => {
        if(idx === currentSongIndex && isPlaying) {
            btn.innerHTML = '<i class="fas fa-pause"></i>';
        } else {
            btn.innerHTML = '<i class="fas fa-play"></i>';
        }
    });

    // Reset all large cards
    document.querySelectorAll('.card .play-btn-large').forEach((btn, idx) => {
        if(idx === currentSongIndex && isPlaying) {
            btn.innerHTML = '<i class="fas fa-pause"></i>';
        } else {
            btn.innerHTML = '<i class="fas fa-play"></i>';
        }
    });
}

function prevSong() {
    currentSongIndex--;
    if (currentSongIndex < 0) {
        currentSongIndex = songs.length - 1;
    }
    loadSong(songs[currentSongIndex]);
    if (isPlaying) playSong();
}

function nextSong() {
    currentSongIndex++;
    if (currentSongIndex > songs.length - 1) {
        currentSongIndex = 0;
    }
    loadSong(songs[currentSongIndex]);
    if (isPlaying) playSong();
}

function updateProgress(e) {
    const { duration, currentTime } = e.srcElement;
    
    // Update progress bar width
    if (duration) {
        const progressPercent = (currentTime / duration) * 100;
        progressBar.style.width = `${progressPercent}%`;
        
        // Update time display
        currentTimeEl.textContent = formatTime(currentTime);
        totalTimeEl.textContent = formatTime(duration);
    }
}

function formatTime(seconds) {
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
}

function setProgress(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const duration = audioPlayer.duration;
    
    if (duration) {
        audioPlayer.currentTime = (clickX / width) * duration;
    }
}

function setVolume(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    let volume = clickX / width;
    
    // Clamp volume between 0 and 1
    if (volume < 0) volume = 0;
    if (volume > 1) volume = 1;
    
    audioPlayer.volume = volume;
    volumeBar.style.width = `${volume * 100}%`;
}

// Event Listeners
playPauseBtn.addEventListener('click', togglePlay);
prevBtn.addEventListener('click', prevSong);
nextBtn.addEventListener('click', nextSong);
audioPlayer.addEventListener('timeupdate', updateProgress);
audioPlayer.addEventListener('ended', nextSong);
progressContainer.addEventListener('click', setProgress);
volumeContainer.addEventListener('click', setVolume);

// Handle loaded metadata to show total time before playing
audioPlayer.addEventListener('loadedmetadata', () => {
    totalTimeEl.textContent = formatTime(audioPlayer.duration);
});

// Set initial volume
audioPlayer.volume = 1;

// Init
init();
