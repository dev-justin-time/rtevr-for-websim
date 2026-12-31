
(() => {
  const toastContainer = document.querySelector('.toast-container');
  const announce = (message) => {
    if (!toastContainer) return;
    toastContainer.textContent = '';
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toastContainer.appendChild(toast);
    window.setTimeout(() => toast.remove(), 2600);
  };

  document.addEventListener('click', async (event) => {
    const button = event.target.closest('[data-copy]');
    if (!button) return;
    const target = document.getElementById(button.dataset.copy);
    if (!target) return;
    const text = target.textContent;
    try {
      await navigator.clipboard.writeText(text);
      announce('Copied to clipboard.');
    } catch (_) {
      const temporary = document.createElement('textarea');
      temporary.value = text;
      temporary.setAttribute('readonly', '');
      temporary.style.position = 'fixed';
      temporary.style.opacity = '0';
      document.body.appendChild(temporary);
      temporary.select();
      const copied = document.execCommand('copy');
      temporary.remove();
      announce(copied ? 'Copied to clipboard.' : 'Copy was unavailable. Select and copy the text.');
    }
  });

  const search = document.getElementById('use-case-search');
  const category = document.getElementById('use-case-category');
  const resultLabel = document.getElementById('use-case-results');
  const cards = Array.from(document.querySelectorAll('[data-use-case]'));
  const groups = Array.from(document.querySelectorAll('[data-category-group]'));
  const updateUseCases = () => {
    const query = (search?.value || '').trim().toLowerCase();
    const selectedCategory = category?.value || 'all';
    let visible = 0;
    cards.forEach((card) => {
      const categoryMatches = selectedCategory === 'all' || card.dataset.category === selectedCategory;
      const textMatches = !query || card.textContent.toLowerCase().includes(query);
      const show = categoryMatches && textMatches;
      card.hidden = !show;
      if (show) visible += 1;
    });
    groups.forEach((group) => {
      group.hidden = !group.querySelector('[data-use-case]:not([hidden])');
    });
    if (resultLabel) resultLabel.textContent = `Showing ${visible} of ${cards.length} use cases.`;
  };
  search?.addEventListener('input', updateUseCases);
  category?.addEventListener('change', updateUseCases);
})();
  
