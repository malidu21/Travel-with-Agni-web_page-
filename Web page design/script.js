// Hamburger menu functionality
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
  });
});

// User Management Class
class UserManager {
  constructor() {
    this.storageKey = 'travelWithAgni_userData';
    this.popupDelay = 2000; // 2 seconds
    this.isLoggedIn = false;
  }

  init() {
    this.checkLoginStatus();
    this.setupEventListeners();
    this.checkLoginState();
  }

  checkLoginStatus() {
    const userData = this.getUserData();
    
    if (!userData.hasSignedUp && !userData.dontShowPopup) {
      setTimeout(() => {
        this.showPopup();
      }, this.popupDelay);
    }
  }

  getUserData() {
    const defaultData = {
      hasSignedUp: false,
      dontShowPopup: false,
      lastVisit: null,
      email: null
    };

    const storedData = localStorage.getItem(this.storageKey);
    return storedData ? JSON.parse(storedData) : defaultData;
  }

  saveUserData(data) {
    const currentData = this.getUserData();
    const updatedData = { ...currentData, ...data };
    localStorage.setItem(this.storageKey, JSON.stringify(updatedData));
  }

  showPopup() {
    document.getElementById('signupPopup').style.display = 'flex';
  }

  hidePopup() {
    document.getElementById('signupPopup').style.display = 'none';
  }

  setupEventListeners() {
    // Close button handler
    document.querySelector('.close-popup').addEventListener('click', () => {
      this.hidePopup();
      
      if (document.getElementById('dontShowAgain').checked) {
        this.saveUserData({ dontShowPopup: true });
      }
    });

    // Form submission handler
    document.getElementById('signupForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const formData = new FormData(e.target);
      const userData = {
        name: formData.get('name'),
        email: formData.get('email')
      };

      // Save to localStorage
      this.saveUserData({ ...userData, hasSignedUp: false });
      
      // Redirect to signup page with parameters
      const params = new URLSearchParams(userData);
      window.location.href = `signup.html?${params.toString()}`;
    });
  }

  checkLoginState() {
    // Check if user is logged in from session storage
    const loginState = sessionStorage.getItem('isLoggedIn');
    this.isLoggedIn = loginState === 'true';
    this.updateLoginButton();
  }

  updateLoginButton() {
    const loginBtn = document.getElementById('loginBtn');
    if (this.isLoggedIn) {
      loginBtn.textContent = 'Logout';
      loginBtn.classList.add('logged-in');
    } else {
      loginBtn.textContent = 'Login';
      loginBtn.classList.remove('logged-in');
    }
  }

  login() {
    this.isLoggedIn = true;
    sessionStorage.setItem('isLoggedIn', 'true');
    this.updateLoginButton();
  }

  logout() {
    this.isLoggedIn = false;
    sessionStorage.removeItem('isLoggedIn');
    this.updateLoginButton();
  }
}

// Sri Lanka Cities Data
const sriLankaCities = [
  { city: "Colombo", region: "Western Province" },
  { city: "Kandy", region: "Central Province" },
  { city: "Galle", region: "Southern Province" },
  { city: "Anuradhapura", region: "North Central Province" },
  { city: "Sigiriya", region: "Central Province" },
  { city: "Nuwara Eliya", region: "Central Province" },
  { city: "Trincomalee", region: "Eastern Province" },
  { city: "Jaffna", region: "Northern Province" },
  { city: "Batticaloa", region: "Eastern Province" },
  { city: "Negombo", region: "Western Province" },
  { city: "Matara", region: "Southern Province" },
  { city: "Polonnaruwa", region: "North Central Province" },
  { city: "Ella", region: "Uva Province" },
  { city: "Dambulla", region: "Central Province" },
  { city: "Hikkaduwa", region: "Southern Province" },
  { city: "Mirissa", region: "Southern Province" },
  { city: "Arugam Bay", region: "Eastern Province" },
  { city: "Bentota", region: "Southern Province" },
  { city: "Hatton", region: "Central Province" },
  { city: "Badulla", region: "Uva Province" }
];

// Autocomplete Class
class Autocomplete {
  constructor(input, autocompleteBox) {
    this.input = input;
    this.autocompleteBox = autocompleteBox;
    this.setupEventListeners();
  }

  setupEventListeners() {
    this.input.addEventListener('input', () => this.handleInput());
    this.input.addEventListener('focus', () => this.handleInput());
    
    // Close autocomplete when clicking outside
    document.addEventListener('click', (e) => {
      if (!this.input.contains(e.target) && !this.autocompleteBox.contains(e.target)) {
        this.autocompleteBox.style.display = 'none';
      }
    });
  }

  handleInput() {
    const inputValue = this.input.value.toLowerCase();
    
    if (inputValue.length < 1) {
      this.autocompleteBox.style.display = 'none';
      return;
    }

    const matches = sriLankaCities.filter(item => 
      item.city.toLowerCase().includes(inputValue) ||
      item.region.toLowerCase().includes(inputValue)
    );

    if (matches.length > 0) {
      this.showAutocomplete(matches);
    } else {
      this.autocompleteBox.style.display = 'none';
    }
  }

  showAutocomplete(matches) {
    this.autocompleteBox.innerHTML = '';
    
    matches.forEach(item => {
      const div = document.createElement('div');
      div.className = 'autocomplete-item';
      div.innerHTML = `
        <span class="city-name">${item.city}</span>
        <span class="region">${item.region}</span>
      `;
      
      div.addEventListener('click', () => {
        this.input.value = item.city;
        this.autocompleteBox.style.display = 'none';
      });
      
      this.autocompleteBox.appendChild(div);
    });
    
    this.autocompleteBox.style.display = 'block';
  }
}

// Scroll Animation Function
function handleScrollAnimation() {
  const sections = document.querySelectorAll('.popular-destination');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('appear');
        
        const cards = entry.target.querySelectorAll('.card');
        cards.forEach((card, cardIndex) => {
          card.style.setProperty('--card-index', cardIndex);
        });
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  sections.forEach(section => {
    observer.observe(section);
  });
}

// Initialize everything when page loads
window.addEventListener('load', () => {
  // Initialize user management
  const userManager = new UserManager();
  userManager.init();

  // Initialize scroll animation
  handleScrollAnimation();

  // Initialize autocomplete
  const destinationInput = document.getElementById('destination');
  const autocompleteBox = document.getElementById('autocomplete-box');
  new Autocomplete(destinationInput, autocompleteBox);
});

// Header scroll effect
window.addEventListener('scroll', () => {
  const header = document.querySelector('.header');
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

document.addEventListener('DOMContentLoaded', function() {
    const userManager = new UserManager();
    const loginBtn = document.getElementById('loginBtn');
    const loginPopup = document.getElementById('loginPopup');

    loginBtn.addEventListener('click', function(e) {
        e.preventDefault();
        if (userManager.isLoggedIn) {
            userManager.logout();
            alert('Logged out successfully!');
        } else {
            loginPopup.style.display = 'flex';
            setTimeout(() => {
                loginPopup.classList.add('active');
            }, 10);
        }
    });

    // Update login form submission
    const loginForm = document.getElementById('loginForm');
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        formData.append('login', 'true');

        fetch('login.php', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            if (data.status === 'success') {
                userManager.login();
                loginPopup.style.display = 'none';
                loginForm.reset();
                alert('Login successful!');
            } else {
                alert(data.message);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('An error occurred. Please try again.');
        });
    });

    // Update the close popup handler
    document.getElementById('closeLoginPopup').addEventListener('click', function() {
        loginPopup.classList.remove('active');
        setTimeout(() => {
            loginPopup.style.display = 'none';
        }, 300);
    });

    // Close popup when clicking outside
    loginPopup.addEventListener('click', function(e) {
        if (e.target === loginPopup) {
            loginPopup.classList.remove('active');
            setTimeout(() => {
                loginPopup.style.display = 'none';
            }, 300);
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const popup = document.getElementById('destinationPopup');
    const popupImage = document.getElementById('popupImage');
    const popupTitle = document.getElementById('popupTitle');
    const popupDescription = document.getElementById('popupDescription');
    const closePopup = popup.querySelector('.close-popup');

    // Full descriptions object
    const fullDescriptions = {
        'Sigiriya Sri Lanka': {
            image: 'sigiriya.jpeg',
            description: `Sigiriya, also called the Lion Rock, is an extraordinary UNESCO World Heritage Site that reflects the brilliance of ancient Sri Lankan engineering and art. 
            Situated in the Matale District, this fortress was built by King Kashyapa in the 5th century. At its summit, it features palace ruins, water gardens, and frescoes, 
            offering breathtaking views of the surrounding countryside. The rock itself rises nearly 200 meters above the surrounding plains, 
            making it an iconic feature of Sri Lanka's cultural triangle. Sigiriya is also home to unique archaeological and cultural treasures, 
            including the famous Mirror Wall, which is inscribed with ancient poetry. A climb to the top takes you through lush greenery, ancient stairs, 
            and even remnants of lion paws, highlighting its nickname. Sigiriya seamlessly blends natural beauty, history, and architectural ingenuity.`
        },
        // Add other destinations similarly
    };

    // Add click event to all read more buttons
    document.querySelectorAll('.read-more').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const card = this.closest('.card');
            const title = card.querySelector('h2').textContent;
            const image = card.querySelector('img').src;
            const description = fullDescriptions[title]?.description || card.querySelector('p').textContent;

            popupImage.src = image;
            popupTitle.textContent = title;
            popupDescription.textContent = description;
            popup.style.display = 'block';
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        });
    });

    // Close popup when clicking the close button
    closePopup.addEventListener('click', function() {
        popup.style.display = 'none';
        document.body.style.overflow = 'auto'; // Enable scrolling
    });

    // Close popup when clicking outside
    popup.addEventListener('click', function(e) {
        if (e.target === popup) {
            popup.style.display = 'none';
            document.body.style.overflow = 'auto'; // Enable scrolling
        }
    });
});