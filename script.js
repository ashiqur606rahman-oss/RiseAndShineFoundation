const toggle = document.getElementById('languageToggle');
let language = 'bn';
toggle.addEventListener('click', () => {
  language = language === 'bn' ? 'en' : 'bn';
  document.documentElement.lang = language;
  document.querySelectorAll('[data-bn][data-en]').forEach((element) => {
    element.textContent = element.dataset[language];
  });
  toggle.textContent = language === 'bn' ? 'EN' : 'বাংলা';
});
document.getElementById('year').textContent = new Date().getFullYear();