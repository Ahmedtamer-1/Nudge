document.addEventListener('DOMContentLoaded', () => {
  // Smooth scroll helper for anchor links
  const scrollLinks = document.querySelectorAll('.btn-scroll, a[href^="#"]');
  
  scrollLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      
      // If the link is just a placeholder "#", don't do anything or prevent default
      if (targetId === '#') {
        e.preventDefault();
        return;
      }
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Clicking on the text part of the sticky bar should also scroll to the CTA
  const stickyBar = document.getElementById('sticky-bar');
  if (stickyBar) {
    stickyBar.addEventListener('click', (e) => {
      // Only scroll if the click wasn't on the store badge link itself
      if (!e.target.closest('a')) {
        const ctaSection = document.getElementById('final-cta');
        if (ctaSection) {
          ctaSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  }
});
