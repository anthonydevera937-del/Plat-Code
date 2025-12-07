document.addEventListener('DOMContentLoaded', function() {
    
    const wallpaperLayers = document.querySelectorAll('.wallpaper-layer');
    const contentSections = document.querySelectorAll('.content-section');
    let currentWallpaperIndex = 1;

    function updateWallpaper() {
        let activeSectionIndex = 1; 
        contentSections.forEach(section => {
            const rect = section.getBoundingClientRect();
            if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
                activeSectionIndex = parseInt(section.getAttribute('data-index'));
            }
        });

        if (activeSectionIndex !== currentWallpaperIndex) {
            
            wallpaperLayers.forEach(layer => {
                const layerIndex = parseInt(layer.getAttribute('data-index'));
                if (layerIndex === currentWallpaperIndex) {
                    layer.classList.remove('active');
                }
            });

            wallpaperLayers.forEach(layer => {
                const layerIndex = parseInt(layer.getAttribute('data-index'));
                if (layerIndex === activeSectionIndex) {
                    layer.classList.add('active');
                }
            });

            currentWallpaperIndex = activeSectionIndex;
        }
    }
    
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(updateWallpaper, 100); 
    });
    
    updateWallpaper();


    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetId = button.getAttribute('data-tab');

            tabButtons.forEach(btn => btn.classList.remove('active'));
            
            tabContents.forEach(content => content.classList.remove('active'));

            button.classList.add('active');

            const targetContent = document.getElementById(targetId);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });

    if (tabButtons.length > 0 && tabContents.length > 0) {
        tabButtons[0].classList.add('active');
        tabContents[0].classList.add('active');
    }
    
    
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const targetId = header.getAttribute('data-accordion');
            const targetContent = document.getElementById(targetId);

            header.classList.toggle('active');
            targetContent.classList.toggle('active');

            if (targetContent.classList.contains('active')) {
                targetContent.style.maxHeight = targetContent.scrollHeight + 40 + "px"; 
            } else {
                targetContent.style.maxHeight = null;
            }
            
            accordionHeaders.forEach(otherHeader => {
                if (otherHeader !== header) {
                    otherHeader.classList.remove('active');
                    const otherContentId = otherHeader.getAttribute('data-accordion');
                    const otherContent = document.getElementById(otherContentId);
                    otherContent.classList.remove('active');
                    otherContent.style.maxHeight = null;
                }
            });
        });
    });

    const detailButtons = document.querySelectorAll('.details-button');

    detailButtons.forEach(button => {
    button.addEventListener('click', () => {
        const targetId = button.dataset.target;
        const targetDetails = document.getElementById(targetId);

        targetDetails.classList.toggle('expanded');
        
        button.classList.toggle('active');

        if (button.classList.contains('active')) {
            button.textContent = 'Hide Details';
        } else {
            button.textContent = 'See Details';
        }
    });
});
});

document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menu-toggle');
    const mainNav = document.getElementById('main-nav');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
            
            const icon = menuToggle.querySelector('i');
            if (mainNav.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times'); 
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars'); 
            }
        });
    }

});