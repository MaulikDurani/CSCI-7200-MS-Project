let heroes = [];
                                heroes.push({src: '/pub/2021-10/hero-1-optimized.jpg', alt: 'Two people at a computer', class: 'hero-img-shown pup-hero-caption-light', borderColor: '#c7a97b' });
                                    heroes.push({src: '/pub/2021-10/hero-2-optimized.jpg', alt: 'Two people at a computer', class: 'hero-img-shown pup-hero-caption-light', borderColor: '#c7a97b' });
                                    heroes.push({src: '/pub/2021-10/hero-3-optimized.jpg', alt: 'Two people at a computer', class: 'hero-img-shown pup-hero-caption-dark', borderColor: '#c7a97b' });
        
        let random_hero_idx = Math.floor(Math.random() * heroes.length);
    let hero_image = document.createElement('img');
    hero_image.src = heroes[random_hero_idx].src;
    hero_image.alt = heroes[random_hero_idx].alt;
    hero_image.className = heroes[random_hero_idx].class;
    document.getElementById('pup-homepage-random-hero').insertBefore(hero_image, document.getElementById('pup-homepage-random-hero-wrapper'));
    if (heroes[random_hero_idx].borderColor != '') {
      let captionElement = document.querySelector('#pup-homepage-random-hero-wrapper .pup-homepage-random-hero-message');
      captionElement.style.setProperty('--borderColor', heroes[random_hero_idx].borderColor);
    }