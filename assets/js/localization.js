// Localization System for English/Arabic
class Localization {
  constructor() {
    this.currentLang = 'en'; // Default language
    this.init();
  }

  init() {
    // Load saved language preference or default to English
    const savedLang = localStorage.getItem('selectedLanguage');
    if (savedLang && (savedLang === 'en' || savedLang === 'ar')) {
      this.currentLang = savedLang;
    }
    
    // Apply language on page load
    this.switchLanguage(this.currentLang);
    
    // Setup event listeners
    this.setupEventListeners();
  }

  setupEventListeners() {
    // Add click event listeners to language switcher
    document.addEventListener('DOMContentLoaded', () => {
      const languageSwitchers = document.querySelectorAll('.language-switch');
      languageSwitchers.forEach(switcher => {
        switcher.addEventListener('click', (e) => {
          e.preventDefault();
          const lang = switcher.getAttribute('data-lang');
          this.switchLanguage(lang);
          
          // Close dropdown if using Bootstrap
          const dropdown = document.getElementById('navbarDropdown');
          if (dropdown && window.bootstrap) {
            const bsDropdown = bootstrap.Dropdown.getInstance(dropdown);
            if (bsDropdown) {
              bsDropdown.hide();
            }
          }
        });
      });
    });
  }

  switchLanguage(lang) {
    if (!translations[lang]) return;
    
    this.currentLang = lang;
    
    // Update HTML attributes
    document.documentElement.lang = lang === 'ar' ? 'ar' : 'en-US';
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    
    // Update dropdown button text
    const dropdownButton = document.getElementById('navbarDropdown');
    if (dropdownButton) {
      dropdownButton.textContent = lang === 'ar' ? 'العربية' : 'English';
    }
    
    // Update all translatable elements
    const elements = document.querySelectorAll('[data-translate]');
    elements.forEach(element => {
      const key = element.getAttribute('data-translate');
      if (translations[lang] && translations[lang][key]) {
        element.innerHTML = translations[lang][key];
      }
    });
    
    // Update placeholder texts
    const placeholderElements = document.querySelectorAll('[data-translate-placeholder]');
    placeholderElements.forEach(element => {
      const key = element.getAttribute('data-translate-placeholder');
      if (translations[lang] && translations[lang][key]) {
        element.placeholder = translations[lang][key];
      }
    });
    
    // Update page title
    document.title = lang === 'ar' ? 'وكالة السفر' : 'Travel Agency';
    
    // Store language preference
    localStorage.setItem('selectedLanguage', lang);
    
    // Apply RTL/LTR specific styles
    this.applyDirectionStyles(lang);
  }

  applyDirectionStyles(lang) {
    const body = document.body;
    
    if (lang === 'ar') {
      body.classList.add('rtl-layout');
      body.classList.remove('ltr-layout');
    } else {
      body.classList.add('ltr-layout');
      body.classList.remove('rtl-layout');
    }
  }

  getCurrentLanguage() {
    return this.currentLang;
  }
}

// Initialize localization system
const localizationSystem = new Localization();