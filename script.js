document.addEventListener("DOMContentLoaded", () => {
  // --- 1. DATASETS ---
  const popularDestinations = [
    "Bali [Indonesia]",
    "New Zealand",
    "USA [United States]",
    "United Kingdom",
    "Australia",
  ];
  const allCountries = [
    "Afghanistan",
    "Albania",
    "Algeria",
    "Andorra",
    "Angola",
    "Argentina",
    "Armenia",
    "Australia",
    "Austria",
    "Azerbaijan",
    "Bahamas",
    "Bahrain",
    "Bangladesh",
    "Barbados",
    "Belarus",
    "Belgium",
    "Belize",
    "Benin",
    "Bhutan",
    "Bolivia",
    "Bosnia",
    "Botswana",
    "Brazil",
    "Brunei",
    "Bulgaria",
    "Cambodia",
    "Cameroon",
    "Canada",
    "Chile",
    "China",
    "Colombia",
    "Comoros",
    "Congo",
    "Costa Rica",
    "Croatia",
    "Cuba",
    "Cyprus",
    "Czech Republic",
    "Denmark",
    "Djibouti",
    "Dominica",
    "Ecuador",
    "Egypt",
    "Estonia",
    "Ethiopia",
    "Fiji",
    "Finland",
    "France",
    "Gabon",
    "Gambia",
    "Georgia",
    "Germany",
    "Ghana",
    "Greece",
    "Grenada",
    "Guatemala",
    "Guinea",
    "Guyana",
    "Haiti",
    "Honduras",
    "Hungary",
    "Iceland",
    "India",
    "Indonesia",
    "Iran",
    "Iraq",
    "Ireland",
    "Israel",
    "Italy",
    "Jamaica",
    "Japan",
    "Jordan",
    "Kazakhstan",
    "Kenya",
    "Kiribati",
    "Kuwait",
    "Kyrgyzstan",
    "Laos",
    "Latvia",
    "Lebanon",
    "Lesotho",
    "Liberia",
    "Libya",
    "Liechtenstein",
    "Lithuania",
    "Luxembourg",
    "Madagascar",
    "Malawi",
    "Malaysia",
    "Maldives",
    "Mali",
    "Malta",
    "Mexico",
    "Moldova",
    "Monaco",
    "Mongolia",
    "Montenegro",
    "Morocco",
    "Mozambique",
    "Myanmar",
    "Namibia",
    "Nauru",
    "Nepal",
    "Netherlands",
    "Nicaragua",
    "Niger",
    "Nigeria",
    "Norway",
    "Oman",
    "Pakistan",
    "Palau",
    "Panama",
    "Paraguay",
    "Peru",
    "Philippines",
    "Poland",
    "Portugal",
    "Qatar",
    "Romania",
    "Russia",
    "Rwanda",
    "Samoa",
    "San Marino",
    "Saudi Arabia",
    "Senegal",
    "Serbia",
    "Seychelles",
    "Singapore",
    "Slovakia",
    "Slovenia",
    "Somalia",
    "South Africa",
    "Spain",
    "Sri Lanka",
    "Sudan",
    "Sweden",
    "Switzerland",
    "Syria",
    "Taiwan",
    "Tajikistan",
    "Tanzania",
    "Thailand",
    "Togo",
    "Tonga",
    "Tunisia",
    "Turkey",
    "Turkmenistan",
    "Tuvalu",
    "Uganda",
    "Ukraine",
    "United Arab Emirates",
    "Uruguay",
    "Uzbekistan",
    "Vanuatu",
    "Vatican City",
    "Venezuela",
    "Vietnam",
    "Yemen",
    "Zambia",
    "Zimbabwe",
  ];

  const destWrapper = document.getElementById("destination-wrapper");
  const destInput = document.getElementById("dest-input");
  const destInputContainer = document.getElementById("dest-input-container");
  const destDropdown = document.getElementById("dest-dropdown");
  const chipsContainer = document.getElementById("selected-chips");
  const arrowIcon = document.getElementById("dest-arrow");

  if (destInput && destDropdown) {
    let selectedDestinations = new Set();
    let currentOptions = [];
    let focusedIndex = -1;

    function openDropdown() {
      destDropdown.classList.remove("hidden");
      arrowIcon.classList.add("rotate-180");
      filterAndRender(destInput.value);
    }
    n;
    function closeDropdown() {
      destDropdown.classList.add("hidden");
      arrowIcon.classList.remove("rotate-180");
      focusedIndex = -1;
    }

    function renderDropdown(popular, all) {
      destDropdown.innerHTML = "";
      currentOptions = [];
      r;
      const addHeader = (text) => {
        const div = document.createElement("div");
        div.className =
          "px-4 py-2 text-xs font-bold text-gray-500 bg-gray-50 uppercase tracking-wider sticky top-0";
        div.innerText = text;
        destDropdown.appendChild(div);
      };

      const addOption = (text) => {
        const div = document.createElement("div");
        div.className =
          "dest-option px-4 py-3 text-sm cursor-pointer text-gray-700 hover:bg-blue-50 hover:text-brand-blue";
        div.innerText = text;

        if (selectedDestinations.has(text)) {
          div.classList.add("bg-blue-50", "text-brand-blue", "font-semibold");
          div.innerHTML +=
            ' <i class="fa-solid fa-check float-right mt-1"></i>';
        }

        div.addEventListener("click", (e) => {
          e.stopPropagation();
          selectDestination(text);
        });

        destDropdown.appendChild(div);
        currentOptions.push({ text: text, element: div });
      };

      if (popular.length > 0) {
        addHeader("Popular Destinations");
        popular.forEach((item) => addOption(item));
      }

      if (all.length > 0) {
        addHeader("World Wide");
        all.forEach((item) => addOption(item));
      }

      if (popular.length === 0 && all.length === 0) {
        const empty = document.createElement("div");
        empty.className = "p-8 text-center text-gray-500";
        empty.innerHTML = `
                    <div class="mb-2"><i class="fa-regular fa-face-frown text-2xl"></i></div>
                    <span class="font-semibold">Destination not found</span>
                `;
        destDropdown.appendChild(empty);
      }
    }

    function filterAndRender(query) {
      const lowerQuery = query.toLowerCase().trim();

      const filteredPopular = popularDestinations.filter((d) =>
        d.toLowerCase().includes(lowerQuery),
      );
      const filteredAll = allCountries.filter(
        (d) =>
          d.toLowerCase().includes(lowerQuery) && !filteredPopular.includes(d), // Avoid duplicates
      );

      renderDropdown(filteredPopular, filteredAll);
    }

    function selectDestination(item) {
      if (!selectedDestinations.has(item)) {
        selectedDestinations.add(item);
        renderChips();
        destInput.value = "";
        filterAndRender("");
        destInput.focus();
      }
    }

    window.removeDestination = function (item) {
      selectedDestinations.delete(item);
      renderChips();
    };

    function renderChips() {
      chipsContainer.innerHTML = "";
      selectedDestinations.forEach((item) => {
        const chip = document.createElement("div");
        chip.className = "chip animate-fadeIn";
        chip.innerHTML = `
                    ${item}
                    <i class="fa-solid fa-xmark" onclick="removeDestination('${item}')"></i>
                `;
        chipsContainer.appendChild(chip);
      });

      if (selectedDestinations.size > 0) {
        destInput.placeholder = "";
      } else {
        destInput.placeholder = "Type or choose your destinations";
      }
    }

    destInputContainer.addEventListener("click", () => {
      destInput.focus();
      openDropdown();
    });

    destInput.addEventListener("input", (e) => {
      openDropdown();
      filterAndRender(e.target.value);
      focusedIndex = -1;
    });

    destInput.addEventListener("keydown", (e) => {
      if (destDropdown.classList.contains("hidden")) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        focusedIndex++;
        if (focusedIndex >= currentOptions.length) focusedIndex = 0;
        updateHighlight();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        focusedIndex--;
        if (focusedIndex < 0) focusedIndex = currentOptions.length - 1;
        updateHighlight();
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (focusedIndex >= 0 && focusedIndex < currentOptions.length) {
          selectDestination(currentOptions[focusedIndex].text);
        }
      } else if (e.key === "Escape") {
        closeDropdown();
      }
    });

    function updateHighlight() {
      currentOptions.forEach((opt) =>
        opt.element.classList.remove("highlighted"),
      );

      if (focusedIndex >= 0 && currentOptions[focusedIndex]) {
        const active = currentOptions[focusedIndex].element;
        active.classList.add("highlighted");
        active.scrollIntoView({ block: "nearest" });
      }
    }

    document.addEventListener("click", (e) => {
      if (!destWrapper.contains(e.target)) {
        closeDropdown();
      }
    });
  }

  const mobileMenu = document.getElementById("mobile-menu");
  const overlay = document.getElementById("mobile-menu-overlay");
  const btnOpen = document.getElementById("mobile-menu-open");
  const btnClose = document.getElementById("mobile-menu-close");

  function toggleMobileMenu() {
    if (mobileMenu) {
      mobileMenu.classList.toggle("-translate-x-full");
      overlay.classList.toggle("hidden");
    }
  }

  if (btnOpen) btnOpen.addEventListener("click", toggleMobileMenu);
  if (btnClose) btnClose.addEventListener("click", toggleMobileMenu);
  if (overlay) overlay.addEventListener("click", toggleMobileMenu);

  window.switchPlan = function (plan) {
    const tabVoyager = document.getElementById("tab-voyager");
    const tabVoyagerPlus = document.getElementById("tab-voyager-plus");
    const voyagerCols = document.querySelectorAll(".plan-voyager");
    const voyagerPlusCols = document.querySelectorAll(".plan-voyager-plus");

    if (plan === "voyager") {
      if (tabVoyager) {
        tabVoyager.classList.add("bg-gray-50");
        tabVoyager.classList.remove("bg-white");
      }
      if (tabVoyagerPlus) {
        tabVoyagerPlus.classList.add("bg-white");
        tabVoyagerPlus.classList.remove("bg-gray-50");
      }
      voyagerCols.forEach((col) => {
        col.classList.remove("hidden");
        col.classList.add("flex");
      });
      voyagerPlusCols.forEach((col) => {
        col.classList.add("hidden");
        col.classList.remove("flex");
      });
    } else {
      if (tabVoyager) {
        tabVoyager.classList.add("bg-white");
        tabVoyager.classList.remove("bg-gray-50");
      }
      if (tabVoyagerPlus) {
        tabVoyagerPlus.classList.add("bg-gray-50");
        tabVoyagerPlus.classList.remove("bg-white");
      }
      voyagerCols.forEach((col) => {
        col.classList.add("hidden");
        col.classList.remove("flex");
      });
      voyagerPlusCols.forEach((col) => {
        col.classList.remove("hidden");
        col.classList.add("flex");
      });
    }
  };

  const form = document.getElementById("quote-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      window.location.href = "plan.html";
    });
  }
});
