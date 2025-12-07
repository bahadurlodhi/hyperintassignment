// Basic interactivity for the prototype.
// 1) Thumbs click -> swap main img
// 2) Live viewer counter (simulated)
// 3) Scarcity stock decrement on add to cart
// 4) Social proof popups periodically
// 5) Post comments into the comment list



const searchIcon = document.getElementById("searchIcon");
const searchBar = document.getElementById("searchBar");

searchIcon.addEventListener("click", () => {
  searchBar.classList.toggle("active");
  if (searchBar.classList.contains("active")) {
    searchBar.focus();
  }
});


const qtyButtons = document.querySelectorAll('.quantity');
qtyButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    qtyButtons.forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    // optionally store the selected value somewhere or use it when adding to cart
    const selectedQty = btn.textContent;  // e.g. "20 ml"
    console.log('Selected quantity:', selectedQty);
  });
});
    



const container = document.querySelector('.testimonials-container');
document.querySelector('.next-btn').addEventListener('click', () => {
  container.scrollBy({ left: 320, behavior: 'smooth' });
});
document.querySelector('.prev-btn').addEventListener('click', () => {
  container.scrollBy({ left: -320, behavior: 'smooth' });
});



document.addEventListener('DOMContentLoaded', () => {
  // Thumb image swap
  const thumbs = document.querySelectorAll('.thumb');
  const mainImg = document.getElementById('mainImg');
  thumbs.forEach((t) => {
    t.addEventListener('click', () => {
      mainImg.src = t.src;
    });
  });

  // (Optional) Make scroll speed slightly vary for a natural feel
const marquee = document.querySelector(".marquee-content");
setInterval(() => {
  marquee.style.animationDuration = (14 + Math.random() * 6) + "s";
}, 5000);


  // Live viewer counter (simulated random fluctuation)
  const liveCountEl = document.getElementById('liveCount');
  let liveCount = Math.floor(Math.random() * 30) + 20; // 20-50
  liveCountEl.textContent = liveCount;
  setInterval(() => {
    const delta = Math.floor(Math.random() * 5) - 1; // -1..3
    liveCount = Math.max(1, liveCount + delta);
    liveCountEl.textContent = liveCount;
  }, 4000);

  // Scarcity / stock handling
  const stockEl = document.getElementById('stockCount');
  let stock = 6;
  stockEl.textContent = stock;
  const stockText = document.getElementById('stockText');
  const addToCart = document.getElementById('addToCart');

  addToCart.addEventListener('click', () => {
    // simulate add to cart
    if (stock > 0) {
      stock--;
      stockEl.textContent = stock;
      showPopup(`${randomName()} from India purchased this item`, mainImg.src);
      if (stock === 0) {
        stockText.textContent = 'Out of stock';
        addToCart.disabled = true;
        addToCart.textContent = 'Out of stock';
        addToCart.classList.remove('primary');
        addToCart.style.opacity = '0.6';
      }
    } else {
      // nothing to do
      showPopup('Sorry — no more stock', mainImg.src);
    }
  });

  // Countdown timer (fake timer for display)
  const countdownEl = document.getElementById('countdown');
  let remainingSec = 2 * 3600 + 17 * 60 + 49; // 2 hours 17 minutes 49 seconds
  function tick() {
    remainingSec = Math.max(0, remainingSec - 1);
    const h = Math.floor(remainingSec / 3600).toString().padStart(2, '0');
    const m = Math.floor((remainingSec % 3600) / 60).toString().padStart(2, '0');
    const s = (remainingSec % 60).toString().padStart(2, '0');
    countdownEl.textContent = `${h}:${m}:${s}`;
  }
  setInterval(tick, 1000);

  // Social proof popup generator
  const popupContainer = document.getElementById('popupContainer');
  function showPopup(text, imgSrc) {
    const el = document.createElement('div');
    el.className = 'popup';
    el.innerHTML = `<img src="${imgSrc}" alt=""><div class="txt">${text}</div>`;
    popupContainer.appendChild(el);
    el.style.opacity = 0;
    requestAnimationFrame(()=> el.style.opacity = 1);
    setTimeout(()=> {
      el.style.opacity = 0;
      setTimeout(()=> el.remove(), 600);
    }, 3500);
  }

  // periodic random social proof
  const buyerNames = ['Riya', 'Ankit', 'Sandeep', 'Priya', 'Mohit', 'Kiran', 'Neha'];
  function randomName(){
    return buyerNames[Math.floor(Math.random()*buyerNames.length)];
  }
  setInterval(()=> {
    showPopup(`${randomName()} from Mumbai purchased this 5 minutes ago`, thumbs[ Math.floor(Math.random()*thumbs.length) ].src);
  }, 8000);

  // Comments posting
  const postBtn = document.getElementById('postComment');
  const commentInput = document.getElementById('commentInput');
  const ratingSelect = document.getElementById('ratingSelect');
  const commentsList = document.getElementById('commentsList');

  postBtn.addEventListener('click', () => {
    const txt = commentInput.value.trim();
    const rating = ratingSelect.value;
    if (!txt) {
      alert('Please add a comment before posting.');
      return;
    }
    const art = document.createElement('article');
    art.className = 'comment';
    art.innerHTML = `<div class="c-head"><strong>You</strong> <span class="c-rating">${'★'.repeat(rating)}</span></div>
                     <div class="c-body">${escapeHtml(txt)}</div>`;
    commentsList.prepend(art);
    commentInput.value = '';
  });

  // small helper to prevent HTML injection
  function escapeHtml(str){
    return str.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  }

});
