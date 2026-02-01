// Get buttons
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

// Make the No button run away
noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * (window.innerWidth - noBtn.offsetWidth - 20);
  const y = Math.random() * (window.innerHeight - noBtn.offsetHeight - 20);

  noBtn.style.position = "fixed";
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
});

// What happens when Yes is clicked
yesBtn.addEventListener("click", () => {
  // Array of images with captions
  const galleryImages = [
    { src: "Photos/bowlBongiwe.jpeg", caption: "My sweetest girl" },
    { src: "Photos/secSelf.jpeg", caption: "Selfies you secretly take on my phone (I love that so much)" },
    { src: "Photos/bestDate.jpeg", caption: "What a day! Best date" },
    { src: "Photos/us.jpeg", caption: "I just look jacked here lol" },
    { src: "Photos/firstPic.jpeg", caption: "First picture I ever took of you" },  
    { src: "Photos/bowlSiya.jpeg", caption: "Favourite picture you ever took of me" },
    { src: "Photos/longDis.jpeg", caption: "Long distance relationship core" },
    { src: "Photos/woman.jpeg", caption: "The literal queen of Earth" },
  ];

  // Generate HTML for gallery
  let galleryHTML = '<div class="gallery">';
  galleryImages.forEach(img => {
    galleryHTML += `
      <figure>
        <img src="${img.src}" alt="gallery image">
        <figcaption>${img.caption}</figcaption>
      </figure>
    `;
  });
  galleryHTML += '</div>';

  // Update content: song → letter → gallery → WhatsApp → closing line
  document.querySelector(".content").innerHTML = `
    <h1>BEBE!!!</h1>

    <!-- Song caption -->
    <p class="song-caption" style="
        text-align:center; 
        font-family: 'Poppins', sans-serif; 
        font-size: 1.3rem; 
        color: #d6456b; 
        margin-top: 1rem;
        font-weight: 500;
    ">
      *cue the music
    </p>

    <iframe
      style="border-radius:12px; margin-top:1rem;"
      src="https://open.spotify.com/embed/track/1knUACOt5yfNAYn7gnYQVt?utm_source=generator&theme=0"
      width="100%" height="352"
      frameborder="0"
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      loading="lazy"></iframe>

    <p class="final-message" style="margin-top:2rem;">
      Distant Loverr, thank you for saying yes shoutout frfr.<br>
      I would love to ask the same question and get the same answer every year — 
      for the next couple of years.<br>
      You truly mean the world to me, <em>sthandwa sam</em>.<br>
      <strong>Ngiyakuthanda</strong><br>
      — Siya
    </p>

    <!-- Gallery at the bottom -->
    ${galleryHTML}

    <!-- WhatsApp reply before closing line -->
    <div class="reply" style="margin-top:1.5rem;">
      <p>This is where you say something cute 💌</p>
      <textarea id="herReply" placeholder="Type here…"></textarea>
    </div>

    <div class="whatsapp" style="margin-top:1rem;">
      <a href="#" id="waLink">Send on WhatsApp</a>
    </div>

    <!-- Fun closing line -->
    <p style="
        text-align:center; 
        font-family: 'Poppins', sans-serif; 
        font-size: 0.6rem; 
        color: #888; 
        margin-top:2rem;
    ">
      Dope, bye🤘❤️
    </p>
  `;

  // WhatsApp link functionality
  document.getElementById("waLink").addEventListener("click", () => {
    const reply = document.getElementById("herReply").value.trim();
    const phoneNumber = "27680590343";

    let url = `https://wa.me/${phoneNumber}`;
    if (reply.length > 0) {
      url += `?text=${encodeURIComponent(reply)}`;
    }

    window.open(url, "_blank");
  });
});
