function scrollMenu(direction) {
    const track = document.getElementById('menuTrack');
    const scrollAmount = 180; // Sesuaikan dengan lebar kartu mini
    
    if (direction === 1) {
        track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    } else {
        track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    }
}