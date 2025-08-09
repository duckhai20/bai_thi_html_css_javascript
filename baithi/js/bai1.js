const filterItems = document.querySelectorAll('.filter-item');
const hexagonItems = document.querySelectorAll('.hexagon-item');

    filterItems.forEach(filter => {
        filter.addEventListener('click', () => {
    filterItems.forEach(item => item.classList.remove('active'));
        filter.classList.add('active');
                
    hexagonItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'scale(0.8)';
                    
    setTimeout(() => {  
        item.style.opacity = '1';
        item.style.transform = 'scale(1)';
        item.style.transition = 'all 0.3s ease';
            }, index * 100);
        });
    });
});

const hexagons = document.querySelectorAll('.hexagon');
        
    hexagons.forEach(hexagon => {
        hexagon.addEventListener('mouseenter', () => {
            hexagon.style.transform = 'scale(1.1) rotate(5deg)';
        });
            
        hexagon.addEventListener('mouseleave', () => {
            hexagon.style.transform = 'scale(1) rotate(0deg)';
        });
    });

const navLinks = document.querySelectorAll('.nav-link');
        
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
    });
});
