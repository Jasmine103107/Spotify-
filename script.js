function playSong(songPath) {
  const audio = document.getElementById('audio-player');
  audio.src = songPath;
  audio.play();
}