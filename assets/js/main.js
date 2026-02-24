document.addEventListener('DOMContentLoaded', () => {
    loadComponent('global-header', 'https://openclaw.bz/components/header.html').then(highlightActiveLinks);
    loadComponent('global-footer', 'https://openclaw.bz/components/footer.html').then(highlightActiveLinks);
    highlightActiveLinks();
});

async function loadComponent(elementId, filePath) {
    const element = document.getElementById(elementId);
    if (!element) return;
    try {
        const response = await fetch(filePath);
        if (!response.ok) throw new Error(`Failed to load ${filePath}`);
        const html = await response.text();
        element.innerHTML = html;
        highlightActiveLinks();
    } catch (error) {
        console.error('Error loading component:', error);
    }
}

function highlightActiveLinks() {
    const currentUrl = window.location.href;
    const links = document.querySelectorAll('nav a');
    links.forEach(link => {
        if (link.href === currentUrl) {
            link.classList.add('active');
        }
    });
}
