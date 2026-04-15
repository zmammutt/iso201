/*!
* Start Bootstrap - Grayscale v7.0.6 (https://startbootstrap.com/theme/grayscale)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-grayscale/blob/master/LICENSE)
*/
//
// Scripts
// 

window.addEventListener('DOMContentLoaded', event => {

    // Navbar shrink function
    var navbarShrink = function () {
        const navbarCollapsible = document.body.querySelector('#mainNav');
        if (!navbarCollapsible) {
            return;
        }
        if (window.scrollY === 0) {
            navbarCollapsible.classList.remove('navbar-shrink')
        } else {
            navbarCollapsible.classList.add('navbar-shrink')
        }

    };

    // Shrink the navbar 
    navbarShrink();

    // Shrink the navbar when page is scrolled
    document.addEventListener('scroll', navbarShrink);

    // Activate Bootstrap scrollspy on the main nav element
    const mainNav = document.body.querySelector('#mainNav');
    if (mainNav) {
        new bootstrap.ScrollSpy(document.body, {
            target: '#mainNav',
            rootMargin: '0px 0px -40%',
        });
    };

    // Collapse responsive navbar when toggler is visible
    const navbarToggler = document.body.querySelector('.navbar-toggler');
    const responsiveNavItems = [].slice.call(
        document.querySelectorAll('#navbarResponsive .nav-link')
    );
    responsiveNavItems.map(function (responsiveNavItem) {
        responsiveNavItem.addEventListener('click', () => {
            if (window.getComputedStyle(navbarToggler).display !== 'none') {
                navbarToggler.click();
            }
        });
    });

});

// Norwegian guessing game
function initGame() {
    console.log('Initializing game...');
    const words = [
        { no: 'hei', en: 'hi' },
        { no: 'takk', en: 'thanks' },
        { no: 'ja', en: 'yes' },
        { no: 'nei', en: 'no' },
        { no: 'vann', en: 'water' },
        { no: 'hus', en: 'house' },
        { no: 'bok', en: 'book' },
        { no: 'mat', en: 'food' },
        { no: 'venn', en: 'friend' },
        { no: 'skole', en: 'school' },
        { no: 'bil', en: 'car' },
        { no: 'kjærlighet', en: 'love' },
        { no: 'sol', en: 'sun' },
        { no: 'måne', en: 'moon' },
        { no: 'stjerne', en: 'star' },
        { no: 'himmel', en: 'sky' },
        { no: 'hav', en: 'sea' },
        { no: 'fjell', en: 'mountain' },
        { no: 'skog', en: 'forest' },
        { no: 'blomst', en: 'flower' },
        { no: 'dyr', en: 'animal' },
        { no: 'fugl', en: 'bird' },
        { no: 'fisk', en: 'fish' },
        { no: 'hund', en: 'dog' },
        { no: 'katt', en: 'cat' },
        { no: 'hest', en: 'horse' },
        { no: 'sjø', en: 'sea' },
        { no: 'elv', en: 'river' },
        { no: 'øy', en: 'island' },
        { no: 'bro', en: 'bridge' },
        { no: 'vei', en: 'road' },
        { no: 'by', en: 'city' },
        { no: 'land', en: 'country' },
        { no: 'verden', en: 'world' },
        { no: 'tid', en: 'time' },
        { no: 'dag', en: 'day' },
        { no: 'natt', en: 'night' },
        { no: 'år', en: 'year' },
        { no: 'menneske', en: 'human' },
        { no: 'barn', en: 'child' },
        { no: 'familie', en: 'family' },
        { no: 'arbeid', en: 'work' },
        { no: 'skjorte', en: 'shirt' },
        { no: 'bukse', en: 'pants' },
        { no: 'sko', en: 'shoes' },
        { no: 'hatt', en: 'hat' },
        { no: 'jakke', en: 'jacket' },
        { no: 'kjole', en: 'dress' },
        { no: 'skjørt', en: 'skirt' },
        { no: 'genser', en: 'sweater' },
        { no: 'sokker', en: 'socks' },
        { no: 'undertøy', en: 'underwear' },
        
        
    ];

    let pool = [];
    let current = null;
    let correctCount = 0;
    let shownCount = 0;

    const wordEl = document.getElementById('word');
    const form = document.getElementById('guess-form');
    const input = document.getElementById('guess-input');
    const feedback = document.getElementById('feedback');
    const scoreEl = document.getElementById('score');
    const retryBtn = document.getElementById('retry-btn');
    const hintBtn = document.getElementById('hint-btn');

    function shuffle(a){
        for(let i=a.length-1;i>0;i--){
            const j=Math.floor(Math.random()*(i+1));
            [a[i],a[j]]=[a[j],a[i]];
        }
        return a;
    }

    const hints = {
        hest: 'an animal a cowboy would ride',
        hund: 'a loyal pet that barks',
        katt: 'a small furry pet that purrs',
        bil: 'a vehicle with four wheels',
        hus: 'a place where people live',
        bok: 'something you read',
        vann: 'what you drink when thirsty',
        skole: 'a place students go to learn',
        sol: 'the bright star you see during the day',
        måne: 'the round object you see at night',
        stjerne: 'a bright point of light in the night sky',
        himmel: 'the blue space above the earth',
        hav: 'the large body of salt water',
        fjell: 'a very tall natural peak',
        skog: 'a large area filled with trees',
        blomst: 'a colorful plant that blooms',
        dyr: 'a living creature that is not a plant',
        fugl: 'a creature that has wings and can usually fly',
        fisk: 'a water animal with gills',
        mat: 'what you eat to stay alive',
        venn: 'a person you like to spend time with',
        kjærlighet: 'the feeling of deep affection',
        tid: 'what clocks measure',
        dag: 'the time when the sun is up',
        natt: 'the time when it is dark outside',
        år: 'the time it takes the earth to circle the sun',
        barn: 'a young person',
        familie: 'a group of people related by blood or love',
        arbeid: 'what people do to earn money',
        skjorte: 'an item of clothing worn on the upper body',
        bukse: 'an item of clothing that covers the legs',
        sko: 'footwear you wear to walk outside',
        hatt: 'a cover you wear on your head',
        jakke: 'a warm outer layer you wear in cool weather',
        kjole: 'a one-piece outfit often worn by women',
        skjørt: 'an outfit that hangs from the waist',
        genser: 'a warm top worn in colder weather',
        sokker: 'soft coverings you wear on your feet',
        undertøy: 'clothes worn under your regular clothes',
        øy: 'land surrounded by water',
        bro: 'a structure built over water or a gap',
        vei: 'the path you drive or walk on',
        by: 'a large town with many buildings',
        land: 'an area that is not water',
        verden: 'all the places and people on earth',
        menneske: 'a human being',
        sol: 'the bright star that gives us daylight',
    };

    function refillPool(){
        pool = shuffle(words.slice());
    }

    function nextWord(){
        if(!pool.length) refillPool();
        current = pool.pop();
        shownCount++;
        wordEl.textContent = current.no;
        input.value = '';
        input.focus();
        updateScore();
        feedback.textContent = '';
        feedback.className = 'feedback';
        console.log('Next word:', current.no);
    }

    function normalize(s){
        return (s||'').toLowerCase().replace(/[\s.,!?]/g,'').normalize('NFKD');
    }

    function updateScore(){
        const shown = Math.max(0, shownCount - 1);
        scoreEl.textContent = `Score: ${correctCount} / ${shown}`;
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        if(!current) return;
        const guess = normalize(input.value);
        const answer = normalize(current.en);
        if(guess === answer){
            correctCount++;
            feedback.textContent = 'Correct!';
            feedback.classList.add('correct');
        } else {
            feedback.textContent = `Wrong — correct: ${current.en}`;
            feedback.classList.add('wrong');
        }
        updateScore();
        setTimeout(nextWord, 1200);
    });

    if(retryBtn){
        retryBtn.addEventListener('click', () => {
            correctCount = 0;
            shownCount = 0;
            refillPool();
            feedback.textContent = '';
            feedback.className = 'feedback';
            updateScore();
            nextWord();
        });
    }

    if(hintBtn){
        hintBtn.addEventListener('click', () => {
            if(!current) return;
            const hintText = hints[current.no] || `a word that describes ${current.en}`;
            feedback.textContent = `Hint: Think of ${hintText}.`;
            feedback.className = 'feedback hint-feedback';
        });
    }

    // Start
    refillPool();
    nextWord();
}

if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', initGame);
} else {
    initGame();
}