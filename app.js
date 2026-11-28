// Pawfect Match - Full JavaScript
document.addEventListener("DOMContentLoaded", function () {
  // 1. Save favourite pets in the browser
  let favourites = JSON.parse(localStorage.getItem("pawfectFavourites") || "[]");

  document.querySelectorAll(".card").forEach(function (card) {
    let petName = card.querySelector("h3")?.textContent.trim();
    if (!petName) return;

    let button = document.createElement("button");
    button.type = "button";
    button.className = "favourite-btn";
    button.textContent = favourites.includes(petName) ? "♥ Saved" : "♡ Save";
    button.addEventListener("click", function () {
      if (favourites.includes(petName)) {
        favourites = favourites.filter(function (name) { return name !== petName; });
        button.textContent = "♡ Save";
      } else {
        favourites.push(petName);
        button.textContent = "♥ Saved";
      }
      localStorage.setItem("pawfectFavourites", JSON.stringify(favourites));
    });
    card.appendChild(button);
  });

  // 2. Search and filter pets on Discover page
  let search = document.getElementById("petSearch");
  let category = document.getElementById("petCategory");
  let cards = document.querySelectorAll(".grid .card");
  function filterPets() {
    let word = search ? search.value.toLowerCase().trim() : "";
    let type = category ? category.value : "all";
    cards.forEach(function (card) {
      let content = card.textContent.toLowerCase();
      let petType = card.dataset.type || "other";
      card.style.display = (content.includes(word) && (type === "all" || type === petType)) ? "" : "none";
    });
  }
  if (search) search.addEventListener("input", filterPets);
  if (category) category.addEventListener("change", filterPets);

  // 3. Save preferences and redirect to swipe.html
  let matchForm = document.getElementById("matchForm");
  if (matchForm) {
    matchForm.addEventListener("submit", function (event) {
      event.preventDefault();
      let petType = document.querySelector('input[name="petType"]:checked')?.value;
      let lifestyle = document.querySelector('input[name="lifestyle"]:checked')?.value;
      let home = document.querySelector('input[name="home"]:checked')?.value;
      if (!petType || !lifestyle || !home) {
        alert("Please select one option in each section.");
        return;
      }
      localStorage.setItem("pawfectPreferences", JSON.stringify({
        petType: petType, lifestyle: lifestyle, home: home
      }));
      window.location.href = "swipe.html";
    });
  }

  // 4. Tinder Swipe Page: Rank by Match % + Direct Drag/Touch Swipe
  let swipeCard = document.getElementById("swipeCard");
  if (swipeCard) {
    let pets = [
      {name:"Buddy", type:"dog", lifestyle:"active", home:"yard", age:"2 years", breed:"Golden Retriever", mood:"Playful", photo:"https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=900&q=80", page:"pet-buddy.html", desc:"Loves walks, squeaky toys, and meeting everyone at the park."},
      {name:"Luna", type:"cat", lifestyle:"relaxed", home:"apartment", age:"1 year", breed:"Domestic Shorthair", mood:"Gentle", photo:"https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=900&q=80", page:"pet-luna.html", desc:"A quiet cuddle expert with a curious side."},
      {name:"Mochi", type:"small", lifestyle:"relaxed", home:"apartment", age:"8 months", breed:"Mini Lop Rabbit", mood:"Easygoing", photo:"https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=900&q=80", page:"pet-mochi.html", desc:"A fluffy little explorer who enjoys gentle company."},
      {name:"Coco", type:"dog", lifestyle:"walks", home:"family", age:"3 years", breed:"Indie Dog", mood:"Loyal", photo:"https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=900&q=80", page:"pet-coco.html", desc:"A loyal buddy who likes relaxed walks and company."},
      {name:"Pepper", type:"cat", lifestyle:"walks", home:"apartment", age:"2 years", breed:"Tabby Cat", mood:"Curious", photo:"https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=900&q=80", page:"pet-pepper.html", desc:"A playful cat with a big personality."},
      {name:"Sunny", type:"bird", lifestyle:"relaxed", home:"apartment", age:"1 year", breed:"Budgie", mood:"Chatty", photo:"https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=900&q=80", page:"pet-sunny.html", desc:"A bright little bird who brings cheerful energy."},
      {name:"Max", type:"dog", lifestyle:"walks", home:"family", age:"4 years", breed:"Labrador Mix", mood:"Gentle", photo:"https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=80", page:"pet-max.html", desc:"Patient and affectionate, happiest near his people."},
      {name:"Miso", type:"cat", lifestyle:"relaxed", home:"family", age:"3 years", breed:"Calico Cat", mood:"Cuddly", photo:"https://images.unsplash.com/photo-1511044568932-338cba0ad803?auto=format&fit=crop&w=900&q=80", page:"pet-miso.html", desc:"A relaxed lap companion who loves cozy corners."},
      {name:"Peanut", type:"small", lifestyle:"relaxed", home:"apartment", age:"6 months", breed:"Hamster", mood:"Curious", photo:"https://images.unsplash.com/photo-1425082661705-1834bfd09dca?auto=format&fit=crop&w=900&q=80", page:"pet-peanut.html", desc:"A tiny explorer who needs a safe enriched habitat."},
      {name:"Sky", type:"bird", lifestyle:"relaxed", home:"apartment", age:"10 months", breed:"Finch", mood:"Gentle", photo:"https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=900&q=80", page:"pet-sky.html", desc:"A delicate observer who enjoys a calm environment."}
    ];

    let prefs = JSON.parse(localStorage.getItem("pawfectPreferences")) || { petType: "any", lifestyle: "walks", home: "apartment" };

    // Calculate match percentage & sort highest first
    pets.forEach(function (pet) {
      let score = 40;
      if (prefs.petType === "any" || pet.type === prefs.petType) score += 30;
      if (pet.lifestyle === prefs.lifestyle) score += 15;
      if (pet.home === prefs.home) score += 15;
      pet.match = score;
    });
    pets.sort(function (a, b) { return b.match - a.match; });

    swipeCard.innerHTML = "";

    // Build stacked cards (reverse order so highest match is on top)
    pets.slice().reverse().forEach(function (pet) {
      let card = document.createElement("div");
      card.className = "tinder-card";
      card.innerHTML =
        '<span class="match-pill">' + pet.match + '% Match</span>' +
        '<span class="swipe-stamp like-stamp" style="opacity:0;position:absolute;top:26px;left:26px;border:3px solid #347c55;color:#347c55;padding:4px 10px;border-radius:8px;font-weight:700;font-size:18px;transform:rotate(-12deg);z-index:3;">LIKE</span>' +
        '<span class="swipe-stamp nope-stamp" style="opacity:0;position:absolute;top:26px;right:26px;border:3px solid #d8747a;color:#d8747a;padding:4px 10px;border-radius:8px;font-weight:700;font-size:18px;transform:rotate(12deg);z-index:3;background:#fff;">NOPE</span>' +
        '<div class="pet-art" style="height:230px"><img draggable="false" src="' + pet.photo + '" alt="' + pet.name + '"></div>' +
        '<div><h2 style="margin:8px 0 2px">' + pet.name + ', ' + pet.age + '</h2>' +
        '<p style="margin:0 0 6px">' + pet.breed + ' · ' + pet.mood + '</p>' +
        '<p style="margin:0 0 10px">' + pet.desc + '</p></div>' +
        '<div class="actions" style="justify-content:center;margin-top:0">' +
        '<button class="btn dark skip-btn" type="button">× Skip</button>' +
        '<a class="btn" href="' + pet.page + '" style="background:#f3e9e4;color:#302a33">Profile</a>' +
        '<button class="btn like-btn" type="button">♥ Like</button></div>';

      let likeStamp = card.querySelector(".like-stamp");
      let nopeStamp = card.querySelector(".nope-stamp");
      let startX = 0, currentX = 0, dragging = false;

      function startDrag(clientX, target) {
        if (target.closest("button, a")) return;
        dragging = true;
        startX = clientX;
        card.style.transition = "none";
      }

      function moveDrag(clientX) {
        if (!dragging) return;
        currentX = clientX - startX;
        card.style.transform = "translateX(" + currentX + "px) rotate(" + (currentX * 0.06) + "deg)";

        // Fade in LIKE or NOPE stamp based on drag distance
        let opacity = Math.min(Math.abs(currentX) / 90, 1);
        if (currentX > 0) {
          likeStamp.style.opacity = opacity;
          nopeStamp.style.opacity = 0;
        } else {
          nopeStamp.style.opacity = opacity;
          likeStamp.style.opacity = 0;
        }
      }

      function endDrag() {
        if (!dragging) return;
        dragging = false;
        card.style.transition = "transform 0.3s ease, opacity 0.3s ease";
        if (currentX > 85) {
          swipeOut(card, pet, true);
        } else if (currentX < -85) {
          swipeOut(card, pet, false);
        } else {
          card.style.transform = "translateX(0) rotate(0)";
          likeStamp.style.opacity = 0;
          nopeStamp.style.opacity = 0;
        }
        currentX = 0;
      }

      // Mouse Events (Desktop)
      card.addEventListener("mousedown", function (e) { startDrag(e.clientX, e.target); });
      window.addEventListener("mousemove", function (e) { moveDrag(e.clientX); });
      window.addEventListener("mouseup", endDrag);

      // Touch Events (Mobile / Trackpad)
      card.addEventListener("touchstart", function (e) { startDrag(e.touches[0].clientX, e.target); }, { passive: true });
      card.addEventListener("touchmove", function (e) { moveDrag(e.touches[0].clientX); }, { passive: true });
      card.addEventListener("touchend", endDrag);

      // Button Clicks
      card.querySelector(".skip-btn").addEventListener("click", function () { swipeOut(card, pet, false); });
      card.querySelector(".like-btn").addEventListener("click", function () { swipeOut(card, pet, true); });

      swipeCard.appendChild(card);
    });

    function swipeOut(card, pet, isLike) {
      card.style.transform = "translateX(" + (isLike ? 500 : -500) + "px) rotate(" + (isLike ? 25 : -25) + "deg)";
      card.style.opacity = "0";
      if (isLike) {
        let liked = JSON.parse(localStorage.getItem("pawfectFavourites") || "[]");
        if (!liked.includes(pet.name)) liked.push(pet.name);
        localStorage.setItem("pawfectFavourites", JSON.stringify(liked));
      }
      setTimeout(function () {
        card.remove();
        if (swipeCard.children.length === 0) {
          swipeCard.style.display = "flex";
          swipeCard.style.flexDirection = "column";
          swipeCard.style.justifyContent = "center";
          swipeCard.style.padding = "28px";
          swipeCard.innerHTML = "<h2>You've met everyone!</h2><p>Your liked pets are saved in your browser.</p><div class='actions' style='justify-content:center'><a class='btn dark' href='preferences.html'>Change preferences</a><a class='btn' href='discover.html'>Discover pets</a></div>";
        }
      }, 300);
    }
  }

  // 5. Contact form: browser-side validation and confirmation (no backend)
  let contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;
      document.getElementById("contactMessage").textContent =
        "Thank you! Your demo message has been received on this page. No email was sent.";
      contactForm.reset();
    });
  }
});