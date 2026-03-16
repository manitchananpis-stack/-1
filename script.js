const movieData = {
    'movie1': {
        title: "ล้วงลับเวทีลวง",
        director: "Director Name 1",
        cast: "Actor A, Actor B",
        synopsis: "เนื้อเรื่องย่อของล้วงลับเวทีลวง...",
        img: "https://via.placeholder.com/300x450?text=Movie+1"
    },
    'movie2': {
        title: "เซลล์ขยันพันธุ์เดือด",
        director: "Director Name 2",
        cast: "Actor C, Actor D",
        synopsis: "การทำงานของเซลล์ในร่างกาย...",
        img: "https://via.placeholder.com/300x450?text=Movie+2"
    },
    'movie3': {
        title: "Gundam Seed Freedom",
        director: "Mitsuo Fukuda",
        cast: "Kira Yamato, Lacus Clyne",
        synopsis: "การต่อสู้เพื่อสันติภาพใน Cosmic Era...",
        img: "https://via.placeholder.com/300x450?text=Movie+3"
    }
};

function openMovieDetails(id) {
    const movie = movieData[id];
    document.getElementById('modalTitle').innerText = movie.title;
    document.getElementById('modalDirector').innerText = movie.director;
    document.getElementById('modalCast').innerText = movie.cast;
    document.getElementById('modalSynopsis').innerText = movie.synopsis;
    document.getElementById('modalImg').src = movie.img;
    document.getElementById('movieModal').style.display = "block";
}

function closeModal() {
    document.getElementById('movieModal').style.display = "none";
}

window.onclick = function(event) {
    if (event.target == document.getElementById('movieModal')) closeModal();
}

document.getElementById('contactForm').onsubmit = function(e) {
    e.preventDefault();
    alert('ส่งข้อมูลเรียบร้อยแล้ว! ขอบคุณที่ติดต่อเรา');
    this.reset();
}