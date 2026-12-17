(() => {
  "use strict";

  const config = window.WANDERLY_CONFIG;
  const destinations = window.WANDERLY_DESTINATIONS || [];
  const packages = window.WANDERLY_PACKAGES || [];
  const hotelTiers = window.WANDERLY_HOTEL_TIERS || [];
  const hotels = window.WANDERLY_HOTELS || [];
  const byId = (id) => document.getElementById(id);
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
  const currency = (amount) => new Intl.NumberFormat("en-IN", {
    style: "currency", currency: "INR", maximumFractionDigits: 0,
  }).format(amount);
  const tripBagStorageKey = "trinova-trip-bag";
  const destinationIds = new Set(destinations.map((destination) => destination.id));
  let tripBagError = "";
  const loadTripBag = () => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(tripBagStorageKey) || "[]");
      if (!Array.isArray(saved)) throw new TypeError("Saved trip bag must be a list.");
      return [...new Set(saved.filter((id) => typeof id === "string" && destinationIds.has(id)))];
    } catch (error) {
      tripBagError = "Saved places could not be loaded from this browser. Check LocalStorage permissions.";
      console.error("Could not read the Wanderly trip bag from LocalStorage.", error);
      return [];
    }
  };
  let tripBag = loadTripBag();

  const setTripBagStatus = (message) => {
    const bookingStatus = byId("trip-bag-status");
    const destinationStatus = byId("trip-cart-status");
    if (bookingStatus) bookingStatus.textContent = message;
    if (destinationStatus) destinationStatus.textContent = message;
  };

  const updateTripBagHeader = () => {
    document.querySelectorAll(".trip-bag-count").forEach((count) => {
      count.textContent = String(tripBag.length);
      const link = count.closest(".trip-bag-link");
      if (link) link.setAttribute("aria-label", `My trip bag, ${tripBag.length} saved ${tripBag.length === 1 ? "place" : "places"}`);
    });
  };

  const updateDestinationSaveButtons = () => {
    document.querySelectorAll("[data-add-trip]").forEach((button) => {
      const saved = tripBag.includes(button.dataset.addTrip);
      button.textContent = saved ? "Remove from trip −" : "Add to trip +";
      button.setAttribute("aria-pressed", String(saved));
    });
  };

  const renderTripBag = () => {
    const container = byId("trip-bag-items");
    if (!container) return;
    const empty = byId("trip-bag-empty");
    const clearButton = byId("clear-trip-bag");
    const savedDestinations = tripBag
      .map((id) => destinations.find((destination) => destination.id === id))
      .filter(Boolean);

    container.innerHTML = savedDestinations.map((destination) => `
      <article class="trip-bag-item">
        <img src="${escapeHtml(destination.image)}" alt="${escapeHtml(destination.alt)}" loading="lazy">
        <div class="trip-bag-item-copy">
          <span class="trip-bag-category">${escapeHtml(destination.category)} · Qatar</span>
          <h3>${escapeHtml(destination.name)}</h3>
          <p>${escapeHtml(destination.description)}</p>
          <strong>${currency(destination.priceMin)}–${currency(destination.priceMax)} <small>estimated per person · demo</small></strong>
        </div>
        <div class="trip-bag-item-actions">
          <a class="text-link" href="booking.html?destination=${encodeURIComponent(destination.id)}#booking-form">Plan this place <span aria-hidden="true">↗</span></a>
          <button class="text-button" type="button" data-remove-trip="${escapeHtml(destination.id)}">Remove</button>
        </div>
      </article>`).join("");

    if (empty) empty.hidden = savedDestinations.length > 0;
    if (clearButton) clearButton.disabled = savedDestinations.length === 0;
    if (tripBagError) setTripBagStatus(tripBagError);
  };

  const saveTripBag = (nextBag) => {
    const normalized = [...new Set(nextBag.filter((id) => destinationIds.has(id)))];
    try {
      window.localStorage.setItem(tripBagStorageKey, JSON.stringify(normalized));
      tripBag = normalized;
      tripBagError = "";
      updateTripBagHeader();
      updateDestinationSaveButtons();
      renderTripBag();
      return true;
    } catch (error) {
      tripBagError = "Could not save your trip bag. Check that browser LocalStorage is enabled.";
      console.error("Could not save the Wanderly trip bag to LocalStorage.", error);
      setTripBagStatus(tripBagError);
      return false;
    }
  };

  document.querySelectorAll(".primary-navigation .navbar-nav").forEach((navbar) => {
    const link = document.createElement("a");
    link.className = "nav-link trip-bag-link";
    link.href = "booking.html#trip-bag";
    link.innerHTML = 'My trip <span class="trip-bag-count">0</span>';
    const planLink = navbar.querySelector(".nav-cta");
    if (planLink) planLink.before(link);
  });
  updateTripBagHeader();
  renderTripBag();

  const packageMarkup = (packageItem) => {
    const destination = destinations.find((item) => item.id === packageItem.destinationId);
    if (!destination) return "";
    return `
      <article class="package-card package-card-${escapeHtml(packageItem.id)}">
        <div class="package-photo"><img src="${escapeHtml(packageItem.image)}" alt="${escapeHtml(packageItem.alt)}" loading="lazy"><span class="package-tier">${escapeHtml(packageItem.tier)} journey</span></div>
        <div class="package-card-body">
          <div class="package-meta"><span>${packageItem.days} days · ${packageItem.nights} nights</span><span>${escapeHtml(destination.name)}, ${escapeHtml(destination.region)}</span></div>
          <h3>${escapeHtml(packageItem.name)}</h3>
          <p class="package-hotel"><span>STAY</span> ${escapeHtml(packageItem.hotel)} <small>· sample only</small></p>
          <ul class="package-activities">${packageItem.activities.map((activity) => `<li>${escapeHtml(activity)}</li>`).join("")}</ul>
          <div class="package-card-bottom"><div><span>From</span><strong>${currency(packageItem.price)}</strong><small>per traveller · demo</small></div><a class="button button-dark" href="booking.html?destination=${encodeURIComponent(destination.id)}&amp;package=${encodeURIComponent(packageItem.id)}#booking-form">Book now <span aria-hidden="true">↗</span></a></div>
        </div>
      </article>`;
  };
  [byId("home-package-grid"), byId("booking-package-grid")].filter(Boolean).forEach((grid) => {
    grid.innerHTML = packages.map(packageMarkup).join("");
  });

  const featuredDestinations = byId("home-destination-grid");
  if (featuredDestinations) {
    featuredDestinations.innerHTML = destinations.slice(0, 4).map((destination) => `
      <article class="col-12 col-md-6 col-lg-3">
        <a class="home-place-card" href="destinations.html#${encodeURIComponent(destination.id)}">
          <img src="${escapeHtml(destination.image)}" alt="${escapeHtml(destination.alt)}" loading="lazy">
          <span class="image-label">${escapeHtml(destination.region)}</span>
          <span class="home-place-title">${escapeHtml(destination.name)}</span>
          <span class="home-place-price">From ${currency(destination.priceMin)} <small>per person · demo</small></span>
        </a>
      </article>`).join("");
  }

  const hotelCardMarkup = (hotel) => `
    <article class="hotel-card qatar-hotel-card">
      <a class="hotel-card-photo-link" href="hotel.html?id=${encodeURIComponent(hotel.id)}" aria-label="View ${escapeHtml(hotel.name)} details">
        <img src="${escapeHtml(hotel.image)}" alt="${escapeHtml(hotel.alt)}" loading="lazy">
      </a>
      <div class="hotel-card-body">
        <div class="hotel-rating"><span aria-hidden="true">★</span> ${escapeHtml(hotel.rating)} <small>sample rating · ${Number(hotel.reviewCount).toLocaleString("en-IN")} demo reviews</small></div>
        <h3><a href="hotel.html?id=${encodeURIComponent(hotel.id)}">${escapeHtml(hotel.name)}</a></h3>
        <p class="hotel-location">${escapeHtml(hotel.area)} · demo listing</p>
        <ul>${hotel.facilities.slice(0, 3).map((facility) => `<li>${escapeHtml(facility)}</li>`).join("")}</ul>
        <div class="hotel-card-bottom">
          <strong>${currency(hotel.pricePerNight)} <small>/ room / night · demo</small></strong>
          <a class="button button-dark" href="hotel.html?id=${encodeURIComponent(hotel.id)}">View stay <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </article>`;
  [byId("home-hotel-grid"), byId("hotel-directory-grid")].filter(Boolean).forEach((grid) => {
    grid.innerHTML = hotels.map(hotelCardMarkup).join("");
  });

  const heroOrbit = byId("hero-orbit");
  if (heroOrbit) {
    const selectOrbitDestination = (id) => {
      heroOrbit.querySelectorAll("[data-orbit-card]").forEach((card) => {
        card.classList.toggle("is-selected", card.dataset.orbitCard === id);
      });
      heroOrbit.querySelectorAll("[data-orbit-target]").forEach((dot) => {
        const selected = dot.dataset.orbitTarget === id;
        dot.classList.toggle("is-selected", selected);
        dot.setAttribute("aria-pressed", String(selected));
      });
    };
    heroOrbit.querySelectorAll("[data-orbit-target]").forEach((dot) => {
      dot.setAttribute("aria-pressed", String(dot.classList.contains("is-selected")));
      dot.addEventListener("click", () => {
        selectOrbitDestination(dot.dataset.orbitTarget);
        const selectedCard = heroOrbit.querySelector(`[data-orbit-card="${dot.dataset.orbitTarget}"]`);
        if (selectedCard && window.matchMedia("(max-width: 991.98px)").matches) {
          heroOrbit.scrollTo({
            left: selectedCard.offsetLeft - (heroOrbit.clientWidth - selectedCard.clientWidth) / 2,
            behavior: "smooth",
          });
        }
      });
    });
    heroOrbit.querySelectorAll("[data-orbit-card]").forEach((card) => {
      card.addEventListener("focus", () => selectOrbitDestination(card.dataset.orbitCard));
      card.addEventListener("mouseenter", () => selectOrbitDestination(card.dataset.orbitCard));
    });
  }

  const menuToggle = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".primary-navigation");
  if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
      const open = menuToggle.getAttribute("aria-expanded") !== "true";
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      navigation.classList.toggle("is-open", open);
    });
    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
        navigation.classList.remove("is-open");
      });
    });
  }

  document.querySelectorAll(".site-footer").forEach((footer) => {
    footer.innerHTML = `
      <div class="footer-top">
        <a class="brand navbar-brand" href="index.html" aria-label="Wanderly home"><span class="brand-mark">w.</span><span>Wanderly<span class="brand-period">.</span></span></a>
          <p>Thoughtful stays and journeys · Qatar</p>
          <span class="footer-copyright">© ${new Date().getFullYear()} Wanderly</span>
      </div>
      <div class="footer-bottom">
        <a href="destinations.html">Destinations</a><a href="booking.html#hotels">Hotels</a><a href="booking.html#packages">Travel packages</a><a href="about.html">About us</a><a href="contact.html">Contact</a><a href="account.html">Sign in</a>
        <a href="${escapeHtml(config ? config.instagram : "https://www.instagram.com/")}" target="_blank" rel="noopener noreferrer">Instagram <span class="demo-tag">demo link</span> ↗</a>
        <a href="${escapeHtml(config ? config.facebook : "https://www.facebook.com/")}" target="_blank" rel="noopener noreferrer">Facebook ↗</a>
        <a href="${escapeHtml(config ? config.pinterest : "https://www.pinterest.com/")}" target="_blank" rel="noopener noreferrer">Pinterest ↗</a>
        <a class="footer-email" href="mailto:${escapeHtml(config ? config.email : "bhavyapatagar40@gmail.com")}">${escapeHtml(config ? config.email : "bhavyapatagar40@gmail.com")}</a>
      </div>
      <div class="footer-contact"><span>${escapeHtml(config ? config.officeAddress : "Doha, Qatar · editable demo office address")}</span><a href="tel:${escapeHtml(config ? config.phone.replace(/[^\d+]/g, "") : "+97400000000")}">${escapeHtml(config ? config.phone : "Phone details to be confirmed")}</a><span>${escapeHtml(config ? `${config.workingDays} · ${config.workingHours}` : "Office hours to be confirmed")}</span></div>
      <p class="footer-disclaimer">Demo website: sample hotels, reviews, amenities and prices are illustrative. No live inventory, confirmed bookings or online payments.</p>`;
  });

  if (config) {
    document.querySelectorAll("[data-office-field]").forEach((element) => {
      const key = element.dataset.officeField;
      if (Object.prototype.hasOwnProperty.call(config, key)) element.textContent = config[key];
    });
    document.querySelectorAll("[data-office-email]").forEach((element) => {
      element.textContent = config.email;
      element.href = `mailto:${config.email}`;
    });
    document.querySelectorAll("[data-social-link]").forEach((element) => {
      element.href = config.instagram;
    });
  }

  document.querySelectorAll("[data-destination-select]").forEach((select) => {
    destinations.forEach((destination) => {
      const option = document.createElement("option");
      option.value = destination.id;
      option.textContent = `${destination.name} — ${destination.region}`;
      select.append(option);
    });
  });

  const localDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };
  const today = localDate(new Date());
  document.querySelectorAll('input[type="date"]').forEach((input) => { input.min = today; });

  const homePlanner = byId("home-planner-form");
  if (homePlanner) {
    const checkIn = homePlanner.querySelector('[name="departure"]');
    const checkOut = homePlanner.querySelector('[name="return"]');
    const syncSearchDates = () => {
      checkOut.min = checkIn.value || today;
      checkOut.setCustomValidity(checkIn.value && checkOut.value && checkOut.value <= checkIn.value
        ? "Check-out must be after check-in."
        : "");
    };
    checkIn.addEventListener("change", syncSearchDates);
    checkOut.addEventListener("change", syncSearchDates);
    syncSearchDates();
    homePlanner.addEventListener("submit", (event) => {
      event.preventDefault();
      syncSearchDates();
      if (!homePlanner.reportValidity()) return;
      const formData = new FormData(homePlanner);
      const params = new URLSearchParams({
        destination: String(formData.get("destination")),
        departure: String(formData.get("departure")),
        return: String(formData.get("return")),
        travellers: String(formData.get("travellers")),
      });
      window.location.href = `booking.html?${params.toString()}`;
    });
  }

  const destinationGrid = byId("destination-grid");
  if (destinationGrid) {
    const search = byId("destination-search");
    const category = byId("destination-category");
    const count = byId("destination-count");
    const renderDestinations = () => {
      const term = (search.value || "").trim().toLowerCase();
      const selectedCategory = category.value;
      const filtered = destinations.filter((destination) => {
        const content = [
          destination.name, destination.region, destination.category, destination.description,
          destination.location, ...destination.attractions, ...destination.activities,
        ].join(" ").toLowerCase();
        return (!term || content.includes(term)) && (!selectedCategory || destination.category === selectedCategory);
      });
      count.textContent = `${filtered.length} ${filtered.length === 1 ? "place" : "places"}`;
      if (filtered.length === 0) {
        destinationGrid.innerHTML = '<div class="col-12"><p class="empty-state">No destinations match that search. Try another place or trip style.</p></div>';
        return;
      }
      destinationGrid.innerHTML = filtered.map((destination) => {
        const safeId = escapeHtml(destination.id);
        const safeName = escapeHtml(destination.name);
        const saved = tripBag.includes(destination.id);
        const attractions = destination.attractions.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
        const activities = destination.activities.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
        const schedule = destination.hoursUrl
          ? `${escapeHtml(destination.hours)} <a href="${escapeHtml(destination.hoursUrl)}" target="_blank" rel="noopener noreferrer">Official visitor information ↗</a>`
          : escapeHtml(destination.hours);
        return `
          <article class="col-12 col-md-6 col-xl-4" id="${safeId}">
            <div class="destination-card">
              <button class="destination-card-image flashcard" type="button" data-flashcard aria-pressed="false" aria-label="Flip image card for ${safeName}">
                <span class="flashcard-inner">
                  <span class="flashcard-front">
                    <img src="${escapeHtml(destination.image)}" alt="${escapeHtml(destination.alt)}" loading="lazy">
                    <span class="image-label">${escapeHtml(destination.region)}</span>
                    <span class="flashcard-front-title">${safeName}</span>
                    <span class="flashcard-prompt">FLIP FOR A NOTE ↻</span>
                  </span>
                  <span class="flashcard-back" aria-hidden="true">
                    <span class="flashcard-overline">A NOTE FROM THE ROAD</span>
                    <span class="flashcard-back-title">${safeName}</span>
                    <span class="flashcard-back-copy">${escapeHtml(destination.description)}</span>
                    <span class="flashcard-prompt">TURN BACK TO THE PHOTO ↻</span>
                  </span>
                </span>
              </button>
              <div class="destination-card-content">
                <div class="destination-meta"><span>${escapeHtml(destination.category)}</span><span>Qatar</span></div>
                <h2>${safeName}</h2>
                <p class="destination-description">${escapeHtml(destination.description)}</p>
                <div class="destination-price"><strong>${currency(destination.priceMin)}–${currency(destination.priceMax)}</strong><span>Estimated per person · 3 days / 2 nights · demo price</span></div>
                <div class="destination-actions"><span class="destination-area-label">${escapeHtml(destination.region)}</span><button class="save-place-button" type="button" data-add-trip="${safeId}" aria-pressed="${saved}">${saved ? "Remove from trip −" : "Add to trip +"}</button><button class="destination-more-button" type="button" data-open-details="${safeId}" aria-controls="${safeId}-details" aria-expanded="false">Explore more <span aria-hidden="true">↗</span></button><a class="button button-dark" href="booking.html?destination=${encodeURIComponent(destination.id)}">Plan this trip <span aria-hidden="true">↗</span></a></div>
                <details class="destination-details" id="${safeId}-details">
                  <summary>Location, activities & visitor notes</summary>
                  <dl>
                    <dt>Exact location</dt><dd>${escapeHtml(destination.location)}</dd>
                    <dt>Popular attractions</dt><dd><ul>${attractions}</ul></dd>
                    <dt>Things to do</dt><dd><ul>${activities}</ul></dd>
                    <dt>Opening / visiting hours</dt><dd>${schedule}</dd>
                    <dt>Price guide</dt><dd>Indicative estimate only, per person for a 3-day / 2-night Qatar itinerary. Flights, visas, transport, live accommodation rates and availability are excluded. No booking is made.</dd>
                  </dl>
                  <p class="destination-credit">Photo: ${escapeHtml(destination.credit)}</p>
                </details>
              </div>
            </div>
          </article>`;
      }).join("");
      destinationGrid.querySelectorAll(".destination-details").forEach((details) => {
        details.addEventListener("toggle", () => {
          const button = destinationGrid.querySelector(`[data-open-details="${details.id.replace(/-details$/, "")}"]`);
          if (button) button.setAttribute("aria-expanded", String(details.open));
        });
      });
    };
    search.addEventListener("input", renderDestinations);
    category.addEventListener("change", renderDestinations);
    destinationGrid.addEventListener("click", (event) => {
      const exploreButton = event.target.closest("[data-open-details]");
      if (exploreButton) {
        const details = byId(`${exploreButton.dataset.openDetails}-details`);
        if (details) {
          details.open = true;
          exploreButton.setAttribute("aria-expanded", "true");
          details.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
        return;
      }

      const saveButton = event.target.closest("[data-add-trip]");
      if (saveButton) {
        const destination = destinations.find((item) => item.id === saveButton.dataset.addTrip);
        if (!destination) return;
        const alreadySaved = tripBag.includes(destination.id);
        const nextBag = alreadySaved
          ? tripBag.filter((id) => id !== destination.id)
          : [...tripBag, destination.id];
        if (saveTripBag(nextBag)) {
          setTripBagStatus(alreadySaved
            ? `${destination.name} removed from your trip bag.`
            : `${destination.name} saved to your trip bag.`);
        }
        return;
      }
      const card = event.target.closest("[data-flashcard]");
      if (!card) return;
      const flipped = !card.classList.contains("is-flipped");
      card.classList.toggle("is-flipped", flipped);
      card.setAttribute("aria-pressed", String(flipped));
      card.setAttribute("aria-label", `${flipped ? "Show photo for" : "Flip image card for"} ${card.closest(".destination-card").querySelector("h2").textContent}`);
      card.querySelector(".flashcard-front").setAttribute("aria-hidden", String(flipped));
      card.querySelector(".flashcard-back").setAttribute("aria-hidden", String(!flipped));
    });
    renderDestinations();
    updateDestinationSaveButtons();
  }

  document.addEventListener("click", (event) => {
    const removeButton = event.target.closest("[data-remove-trip]");
    if (removeButton) {
      const id = removeButton.dataset.removeTrip;
      const destination = destinations.find((item) => item.id === id);
      if (saveTripBag(tripBag.filter((savedId) => savedId !== id)) && destination) {
        setTripBagStatus(`${destination.name} removed from your trip bag.`);
      }
      return;
    }

    if (event.target.closest("#clear-trip-bag")) {
      if (saveTripBag([])) setTripBagStatus("Your saved places have been cleared.");
    }
  });

  const bookingForm = byId("booking-form");
  if (bookingForm) {
    const destinationSelect = byId("booking-destination");
    const packageSelect = byId("package-level");
    const departureInput = byId("departure-date");
    const returnInput = byId("return-date");
    const travellerInput = byId("travellers");
    const hotelSelect = byId("hotel");
    const budgetInput = byId("budget");
    const hotelGrid = byId("hotel-grid");
    const hotelEmpty = byId("hotel-empty");
    const estimateDestination = byId("estimate-destination");
    const estimatePackage = byId("estimate-package");
    const estimateDuration = byId("estimate-duration");
    const estimateTravellers = byId("estimate-travellers");
    const estimateRoom = byId("estimate-room");
    const estimateTotal = byId("estimate-total");
    const status = byId("booking-status");
    packages.forEach((packageItem) => {
      const option = document.createElement("option");
      option.value = packageItem.id;
      option.textContent = `${packageItem.tier} package · from ${currency(packageItem.price)} / traveller`;
      packageSelect.append(option);
    });

    const getSelectedHotel = () => hotelTiers
      .map((tier) => ({ ...tier, value: `${destinationSelect.value}-${tier.id}` }))
      .find((hotel) => hotel.value === hotelSelect.value);

    const hotelCardMarkup = (stay, destination) => `
      <article class="hotel-card${stay.value === hotelSelect.value ? " is-selected" : ""}">
        <img src="${escapeHtml(stay.image)}" alt="${escapeHtml(stay.imageAlt)}" loading="lazy">
        <div class="hotel-card-body">
          <div class="hotel-rating"><span aria-hidden="true">★</span> ${escapeHtml(stay.rating)} <small>sample rating</small></div>
          <h3>${escapeHtml(destination.name)} ${escapeHtml(stay.name)}</h3>
          <p class="hotel-location">${escapeHtml(stay.location)} · sample property</p>
          <ul>${stay.facilities.map((facility) => `<li>${escapeHtml(facility)}</li>`).join("")}</ul>
          <div class="hotel-card-bottom"><strong>${currency(stay.pricePerNight)} <small>/ room / night · demo</small></strong><button class="text-button" type="button" data-select-hotel="${escapeHtml(stay.value)}" data-destination-id="${escapeHtml(destination.id)}">${stay.value === hotelSelect.value ? "Selected ✓" : "Choose stay"}</button></div>
        </div>
      </article>`;

    const renderHotels = () => {
      const destination = destinations.find((item) => item.id === destinationSelect.value);
      if (!destination) {
        hotelSelect.innerHTML = '<option value="">Choose a destination first</option>';
        hotelSelect.disabled = true;
        const examples = [
          { destinationId: "doha", tierId: "classic" },
          { destinationId: "lusail", tierId: "view" },
          { destinationId: "inland-sea", tierId: "suite" },
        ].map(({ destinationId, tierId }) => {
          const item = destinations.find((place) => place.id === destinationId);
          const tier = hotelTiers.find((stay) => stay.id === tierId);
          return { ...tier, value: `${item.id}-${tier.id}`, location: item.region, destination: item };
        });
        hotelGrid.innerHTML = examples.map((stay) => hotelCardMarkup(stay, stay.destination)).join("");
        hotelEmpty.hidden = false;
        hotelEmpty.textContent = "Choose one of these illustrative stays to prefill a sample destination, or select a destination in the planner below.";
        return;
      }

      const previousChoice = hotelSelect.value;
      const stays = hotelTiers.map((tier) => ({
        ...tier,
        value: `${destination.id}-${tier.id}`,
        location: destination.region,
      }));
      hotelSelect.innerHTML = stays.map((stay) => `<option value="${escapeHtml(stay.value)}">${escapeHtml(stay.name)} · ${currency(stay.pricePerNight)} / night · demo</option>`).join("");
      hotelSelect.disabled = false;
      hotelSelect.value = stays.some((stay) => stay.value === previousChoice)
        ? previousChoice
        : `${destination.id}-classic`;
      hotelGrid.innerHTML = stays.map((stay) => hotelCardMarkup(stay, destination)).join("");
      hotelEmpty.hidden = false;
      hotelEmpty.textContent = `Illustrative stays for ${destination.name}. These are fictional demo listings, not real hotels or live rates.`;
    };

    const priceEstimate = () => {
      const destination = destinations.find((item) => item.id === destinationSelect.value);
      const selectedPackage = packages.find((item) => item.id === packageSelect.value);
      const selectedHotel = getSelectedHotel();
      const travellers = Number(travellerInput.value) || 0;
      const departure = departureInput.value;
      const returnDate = returnInput.value;
      estimateDestination.textContent = destination ? `${destination.name} · demo` : "Choose a destination";
      estimatePackage.textContent = selectedPackage ? `${selectedPackage.tier} · demo` : "Choose a package";
      estimateTravellers.textContent = String(travellers || "—");
      estimateRoom.textContent = selectedHotel ? `${currency(selectedHotel.pricePerNight)} / night` : "Choose a stay";
      if (!destination || !selectedPackage || !selectedHotel || !departure || !returnDate || returnDate <= departure || !travellers) {
        estimateDuration.textContent = departure && returnDate && returnDate <= departure ? "Check-out must follow check-in" : "Choose dates";
        estimateTotal.textContent = "₹—";
        return null;
      }
      const nights = Math.round((Date.parse(`${returnDate}T12:00:00`) - Date.parse(`${departure}T12:00:00`)) / 86400000);
      const packagePrice = selectedPackage.destinationId === destination.id
        ? selectedPackage.price
        : destination.priceMid * selectedPackage.multiplier;
      const rooms = Math.ceil(travellers / 2);
      const total = Math.round((packagePrice * travellers + selectedHotel.pricePerNight * nights * rooms) / 500) * 500;
      estimateDuration.textContent = `${nights} ${nights === 1 ? "night" : "nights"}`;
      estimateTotal.textContent = currency(total);
      return total;
    };
    const updateReturnMinimum = () => {
      returnInput.min = departureInput.value || today;
      if (returnInput.value && departureInput.value && returnInput.value <= departureInput.value) {
        returnInput.setCustomValidity("Return date must be after the departure date.");
      } else {
        returnInput.setCustomValidity("");
      }
      priceEstimate();
    };
    [packageSelect, departureInput, returnInput, travellerInput, hotelSelect, budgetInput].forEach((input) => {
      input.addEventListener("input", updateReturnMinimum);
      input.addEventListener("change", updateReturnMinimum);
    });
    destinationSelect.addEventListener("change", () => {
      renderHotels();
      updateReturnMinimum();
    });
    departureInput.addEventListener("change", updateReturnMinimum);
    hotelGrid.addEventListener("click", (event) => {
      const button = event.target.closest("[data-select-hotel]");
      if (!button) return;
      if (destinationSelect.value !== button.dataset.destinationId) {
        destinationSelect.value = button.dataset.destinationId;
        renderHotels();
      }
      hotelSelect.value = button.dataset.selectHotel;
      hotelSelect.dispatchEvent(new Event("change", { bubbles: true }));
      renderHotels();
      updateReturnMinimum();
    });

    const query = new URLSearchParams(window.location.search);
    if (query.has("destination")) destinationSelect.value = query.get("destination");
    if (query.has("package")) packageSelect.value = query.get("package");
    if (query.has("departure")) departureInput.value = query.get("departure");
    if (query.has("return")) returnInput.value = query.get("return");
    if (query.has("travellers")) travellerInput.value = query.get("travellers");
    if (!packageSelect.value) packageSelect.value = "city-break";
    renderHotels();
    updateReturnMinimum();

    const renderSavedBookings = () => {
      const saved = byId("saved-bookings");
      try {
        const raw = window.localStorage.getItem("trinova-bookings");
        const bookings = raw ? JSON.parse(raw) : [];
        if (!Array.isArray(bookings)) throw new Error("Saved booking data is not in the expected format.");
        saved.innerHTML = bookings.length ? bookings.map((booking) => `
          <div class="saved-trip-item"><strong>${escapeHtml(booking.reference)} · ${escapeHtml(booking.destinationName)}</strong>
          <span>${escapeHtml(booking.packageName || "Travel package")} · ${escapeHtml(booking.hotelName || "Sample stay")}</span>
          <span>${escapeHtml(booking.departure)} to ${escapeHtml(booking.returnDate)} · ${escapeHtml(booking.travellers)} guest(s)</span>
          <span>Demo estimate: ${currency(Number(booking.estimate) || 0)} · saved locally</span></div>`).join("") : '<p class="form-hint">No saved demo trips yet.</p>';
      } catch (error) {
        saved.textContent = "Unable to read saved trips from this browser. Check LocalStorage permissions and reload.";
        console.error("Could not read Wanderly demo bookings from LocalStorage.", error);
      }
    };
    renderSavedBookings();

    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!bookingForm.reportValidity()) return;
      const estimate = priceEstimate();
      if (!estimate) {
        status.textContent = "Choose a destination and valid travel dates to calculate an estimate.";
        return;
      }
      const formData = new FormData(bookingForm);
      const destination = destinations.find((item) => item.id === String(formData.get("destination")));
      const selectedPackage = packages.find((item) => item.id === String(formData.get("package")));
      const selectedHotel = getSelectedHotel();
      const budget = String(formData.get("budget") || "");
      const reference = `WAN-${Date.now().toString().slice(-6)}`;
      const booking = {
        reference,
        destinationId: destination.id,
        destinationName: destination.name,
        packageId: selectedPackage.id,
        packageName: selectedPackage.tier,
        hotelName: selectedHotel.name,
        roomRate: selectedHotel.pricePerNight,
        departure: String(formData.get("departure")),
        returnDate: String(formData.get("return")),
        travellers: String(formData.get("travellers")),
        hotel: String(formData.get("hotel")),
        preferences: formData.getAll("preferences").map(String),
        budget,
        name: String(formData.get("name")).trim(),
        email: String(formData.get("email")).trim(),
        estimate,
        createdAt: new Date().toISOString(),
      };
      try {
        const existing = JSON.parse(window.localStorage.getItem("trinova-bookings") || "[]");
        if (!Array.isArray(existing)) throw new Error("Saved booking data is not in the expected format.");
        existing.unshift(booking);
        window.localStorage.setItem("trinova-bookings", JSON.stringify(existing.slice(0, 10)));
        renderSavedBookings();
        status.textContent = `Demo travel request ${reference} saved on this device. No hotel or travel booking is confirmed and no payment was taken.${budget && Number(budget) < estimate ? " Your budget is below the current estimate." : ""}`;
      } catch (error) {
        status.textContent = "Could not save this demo trip. Check that browser LocalStorage is enabled, then try again.";
        console.error("Could not save Wanderly demo booking to LocalStorage.", error);
      }
    });

    byId("clear-bookings").addEventListener("click", () => {
      try {
        window.localStorage.removeItem("trinova-bookings");
        status.textContent = "Saved demo trips cleared from this device.";
        renderSavedBookings();
      } catch (error) {
        status.textContent = "Could not clear saved demo trips. Check browser LocalStorage permissions.";
        console.error("Could not clear Wanderly demo bookings from LocalStorage.", error);
      }
    });
  }

  const contactForm = byId("contact-form");
  if (contactForm) {
    const status = byId("contact-status");
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;
      const formData = new FormData(contactForm);
      const message = {
        name: String(formData.get("name")).trim(),
        email: String(formData.get("email")).trim(),
        subject: String(formData.get("subject")),
        message: String(formData.get("message")).trim(),
        createdAt: new Date().toISOString(),
      };
      try {
        const existing = JSON.parse(window.localStorage.getItem("trinova-contact-messages") || "[]");
        if (!Array.isArray(existing)) throw new Error("Saved contact data is not in the expected format.");
        existing.unshift(message);
        window.localStorage.setItem("trinova-contact-messages", JSON.stringify(existing.slice(0, 20)));
        status.textContent = "Your demo message is saved in this browser only. It has not been sent to Wanderly.";
        contactForm.reset();
      } catch (error) {
        status.textContent = "Could not save your demo message. Check browser LocalStorage permissions and try again.";
        console.error("Could not save Wanderly demo contact message to LocalStorage.", error);
      }
    });
  }

  const hotelDetail = byId("hotel-detail");
  if (hotelDetail) {
    const hotel = hotels.find((item) => item.id === new URLSearchParams(window.location.search).get("id"));
    const missing = byId("hotel-not-found");
    const pageContent = byId("hotel-detail-content");
    if (!hotel) {
      if (missing) missing.hidden = false;
      if (pageContent) pageContent.hidden = true;
    } else {
      document.title = `${hotel.name} — Wanderly Qatar`;
      byId("hotel-name").textContent = hotel.name;
      byId("hotel-area").textContent = hotel.area;
      byId("hotel-location-area").textContent = hotel.area;
      byId("hotel-location").textContent = hotel.location;
      byId("hotel-rating").textContent = `${hotel.rating} · ${Number(hotel.reviewCount).toLocaleString("en-IN")} illustrative reviews`;
      byId("hotel-description").textContent = hotel.description;
      byId("hotel-price").textContent = `${currency(hotel.pricePerNight)} / room / night`;
      byId("hotel-facilities").innerHTML = hotel.facilities.map((facility) => `<li>${escapeHtml(facility)}</li>`).join("");
      byId("hotel-reviews").innerHTML = hotel.reviews.map((review) => `
        <article class="hotel-review">
          <div class="hotel-rating" aria-label="Sample guest review">★★★★★ <small>${escapeHtml(review.date)}</small></div>
          <p>“${escapeHtml(review.text)}”</p>
          <span>${escapeHtml(review.author)}</span>
        </article>`).join("");
      const gallery = byId("hotel-gallery");
      const galleryImages = [hotel.image, ...hotel.gallery.filter((image) => image !== hotel.image)];
      gallery.innerHTML = `
        <div class="hotel-gallery-main"><img id="hotel-gallery-main-image" src="${escapeHtml(galleryImages[0])}" alt="${escapeHtml(hotel.alt)}"></div>
        <div class="hotel-gallery-thumbs" role="group" aria-label="Hotel photos">
          ${galleryImages.map((image, index) => `<button type="button" class="hotel-gallery-thumb${index === 0 ? " is-active" : ""}" data-gallery-image="${escapeHtml(image)}" aria-label="Show hotel photo ${index + 1}" aria-pressed="${index === 0}"><img src="${escapeHtml(image)}" alt="" loading="lazy"></button>`).join("")}
        </div>`;
      gallery.addEventListener("click", (event) => {
        const thumb = event.target.closest("[data-gallery-image]");
        if (!thumb) return;
        byId("hotel-gallery-main-image").src = thumb.dataset.galleryImage;
        gallery.querySelectorAll(".hotel-gallery-thumb").forEach((item) => {
          const selected = item === thumb;
          item.classList.toggle("is-active", selected);
          item.setAttribute("aria-pressed", String(selected));
        });
      });

      const roomSelect = byId("hotel-room");
      const roomCards = byId("hotel-room-options");
      roomSelect.innerHTML = hotel.rooms.map((room) => `<option value="${escapeHtml(room.id)}">${escapeHtml(room.name)} · ${currency(room.price)} / night</option>`).join("");
      roomCards.innerHTML = hotel.rooms.map((room, index) => `
        <article class="hotel-room-card${index === 0 ? " is-selected" : ""}">
          <div><h3>${escapeHtml(room.name)}</h3><p>${escapeHtml(room.detail)} · up to ${room.guests} guests</p></div>
          <div class="hotel-room-price"><strong>${currency(room.price)}</strong><span>per room / night · demo</span></div>
          <button type="button" class="text-button" data-room-option="${escapeHtml(room.id)}">${index === 0 ? "Selected ✓" : "Choose room"}</button>
        </article>`).join("");
      const checkIn = byId("hotel-checkin");
      const checkOut = byId("hotel-checkout");
      const guestCount = byId("hotel-guests");
      const estimate = byId("hotel-booking-estimate");
      const bookingForm = byId("hotel-booking-form");
      const bookingStatus = byId("hotel-booking-status");
      const updateHotelEstimate = () => {
        const room = hotel.rooms.find((item) => item.id === roomSelect.value);
        const guests = Number(guestCount.value) || 0;
        if (!room || !checkIn.value || !checkOut.value || checkOut.value <= checkIn.value || !guests) {
          estimate.textContent = "Choose dates and guests";
          checkOut.setCustomValidity(checkIn.value && checkOut.value && checkOut.value <= checkIn.value ? "Check-out must be after check-in." : "");
          return null;
        }
        checkOut.setCustomValidity("");
        const nights = Math.round((Date.parse(`${checkOut.value}T12:00:00`) - Date.parse(`${checkIn.value}T12:00:00`)) / 86400000);
        const total = room.price * nights * Math.ceil(guests / room.guests);
        estimate.textContent = `${currency(total)} · ${nights} ${nights === 1 ? "night" : "nights"} · demo`;
        return total;
      };
      roomSelect.addEventListener("change", () => {
        roomCards.querySelectorAll(".hotel-room-card").forEach((card) => {
          const chosen = card.querySelector("[data-room-option]").dataset.roomOption === roomSelect.value;
          card.classList.toggle("is-selected", chosen);
          card.querySelector("[data-room-option]").textContent = chosen ? "Selected ✓" : "Choose room";
        });
        updateHotelEstimate();
      });
      roomCards.addEventListener("click", (event) => {
        const button = event.target.closest("[data-room-option]");
        if (!button) return;
        roomSelect.value = button.dataset.roomOption;
        roomSelect.dispatchEvent(new Event("change", { bubbles: true }));
      });
      [checkIn, checkOut, guestCount].forEach((input) => {
        input.addEventListener("input", updateHotelEstimate);
        input.addEventListener("change", updateHotelEstimate);
      });
      checkOut.min = checkIn.value || today;
      checkIn.addEventListener("change", () => {
        checkOut.min = checkIn.value || today;
        updateHotelEstimate();
      });
      updateHotelEstimate();
      bookingForm.addEventListener("submit", (event) => {
        event.preventDefault();
        if (!bookingForm.reportValidity()) return;
        const total = updateHotelEstimate();
        if (!total) {
          bookingStatus.textContent = "Choose a valid check-in date, later check-out date and guest count.";
          return;
        }
        const formData = new FormData(bookingForm);
        const chosenRoom = hotel.rooms.find((room) => room.id === String(formData.get("room")));
        const booking = {
          reference: `QAT-${Date.now().toString().slice(-6)}`,
          hotelId: hotel.id,
          hotelName: hotel.name,
          roomName: chosenRoom.name,
          checkIn: String(formData.get("checkin")),
          checkOut: String(formData.get("checkout")),
          guests: Number(formData.get("guests")),
          name: String(formData.get("name")).trim(),
          email: String(formData.get("email")).trim(),
          estimate: total,
          createdAt: new Date().toISOString()
        };
        try {
          const key = "wanderly-qatar-demo-bookings";
          const saved = JSON.parse(window.localStorage.getItem(key) || "[]");
          if (!Array.isArray(saved)) throw new TypeError("Saved hotel requests must be a list.");
          saved.unshift(booking);
          window.localStorage.setItem(key, JSON.stringify(saved.slice(0, 10)));
          bookingStatus.textContent = `Request ${booking.reference} saved on this device. This is a demo only: no room is reserved, availability is not checked and no payment was taken.`;
          const confirmation = byId("hotel-confirmation");
          if (confirmation) {
            confirmation.hidden = false;
            confirmation.innerHTML = `<strong>Your stay idea is saved.</strong><span>Reference ${escapeHtml(booking.reference)} · ${escapeHtml(hotel.name)} · estimated ${currency(total)}.</span>`;
            confirmation.scrollIntoView({ behavior: "smooth", block: "nearest" });
          }
        } catch (error) {
          bookingStatus.textContent = "Could not save your demo request. Check browser storage permissions and try again.";
          console.error("Could not save the Qatar hotel demo request.", error);
        }
      });
    }
  }

  const accountPage = byId("account-page");
  if (accountPage) {
    const accountStorageKey = "wanderly-demo-account";
    const loginForm = byId("account-login-form");
    const registerForm = byId("account-register-form");
    const accountStatus = byId("account-status");
    const accountWelcome = byId("account-welcome");
    const bytesToHex = (bytes) => Array.from(new Uint8Array(bytes), (byte) => byte.toString(16).padStart(2, "0")).join("");
    const derivePassword = async (password, saltHex) => {
      if (!window.crypto || !window.crypto.subtle) throw new Error("Secure browser cryptography is unavailable. Use a current browser over localhost or HTTPS.");
      const salt = Uint8Array.from(saltHex.match(/.{2}/g), (byte) => parseInt(byte, 16));
      const key = await window.crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
      return bytesToHex(await window.crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: 120000, hash: "SHA-256" }, key, 256));
    };
    const readAccount = () => {
      try {
        const raw = window.localStorage.getItem(accountStorageKey);
        return raw ? JSON.parse(raw) : null;
      } catch (error) {
        console.error("Could not read the Wanderly demo account.", error);
        return null;
      }
    };
    const savedAccount = readAccount();
    if (savedAccount && typeof savedAccount.email === "string") {
      accountStatus.textContent = `Demo account ready for ${savedAccount.email}. Sign in here, or register a different demo profile.`;
    }
    document.querySelectorAll("[data-account-tab]").forEach((tab) => {
      tab.addEventListener("click", () => {
        const showRegister = tab.dataset.accountTab === "register";
        loginForm.hidden = showRegister;
        registerForm.hidden = !showRegister;
        document.querySelectorAll("[data-account-tab]").forEach((item) => {
          const selected = item === tab;
          item.classList.toggle("is-active", selected);
          item.setAttribute("aria-selected", String(selected));
        });
        accountStatus.textContent = "";
      });
    });
    registerForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!registerForm.reportValidity()) return;
      const formData = new FormData(registerForm);
      const password = String(formData.get("password"));
      if (password !== String(formData.get("confirm-password"))) {
        accountStatus.textContent = "The passwords do not match.";
        return;
      }
      try {
        const salt = bytesToHex(window.crypto.getRandomValues(new Uint8Array(16)));
        const profile = {
          name: String(formData.get("name")).trim(),
          email: String(formData.get("email")).trim().toLowerCase(),
          salt,
          passwordHash: await derivePassword(password, salt)
        };
        window.localStorage.setItem(accountStorageKey, JSON.stringify(profile));
        registerForm.reset();
        accountStatus.textContent = "Your demo profile is saved in this browser. Sign in to continue. Do not use a real or reused password on this demo site.";
        loginForm.querySelector('[name="email"]').value = profile.email;
        loginForm.hidden = false;
        registerForm.hidden = true;
        document.querySelectorAll("[data-account-tab]").forEach((item) => {
          const selected = item.dataset.accountTab === "login";
          item.classList.toggle("is-active", selected);
          item.setAttribute("aria-selected", String(selected));
        });
      } catch (error) {
        accountStatus.textContent = error.message || "Could not save this demo profile. Check browser storage and try again.";
        console.error("Could not create the Wanderly demo account.", error);
      }
    });
    loginForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!loginForm.reportValidity()) return;
      try {
        const profile = readAccount();
        const formData = new FormData(loginForm);
        const email = String(formData.get("email")).trim().toLowerCase();
        const password = String(formData.get("password"));
        if (!profile || profile.email !== email || !profile.salt || !profile.passwordHash) {
          accountStatus.textContent = "No matching demo profile found. Register first on this device.";
          return;
        }
        if (await derivePassword(password, profile.salt) !== profile.passwordHash) {
          accountStatus.textContent = "That email and password do not match the saved demo profile.";
          return;
        }
        accountWelcome.hidden = false;
        accountWelcome.textContent = `Welcome back, ${profile.name}. You are signed in to this browser demo.`;
        accountStatus.textContent = "Signed in locally. This prototype does not connect to a real account or booking service.";
        loginForm.reset();
      } catch (error) {
        accountStatus.textContent = error.message || "Could not sign in. Check browser storage and try again.";
        console.error("Could not sign in to the Wanderly demo account.", error);
      }
    });
    byId("account-sign-out").addEventListener("click", () => {
      accountWelcome.hidden = true;
      accountWelcome.textContent = "";
      accountStatus.textContent = "You are signed out of this browser session. Your demo profile remains saved on this device.";
    });
  }

  const heroVideo = document.querySelector(".hero-video");
  if (heroVideo) {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    heroVideo.addEventListener("error", () => {
      console.error("Unable to load the Wanderly hero video.", heroVideo.error);
    });
    if (motionPreference.matches) {
      heroVideo.pause();
    } else {
      heroVideo.play().catch((error) => console.error("Unable to play the Wanderly hero video.", error));
    }
    motionPreference.addEventListener("change", (event) => {
      if (event.matches) heroVideo.pause();
      else heroVideo.play().catch((error) => console.error("Unable to play the Wanderly hero video.", error));
    });
  }
})();
