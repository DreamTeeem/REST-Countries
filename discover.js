// Infinite Discovery: South Africa
//
// Each scene is one photograph. Hotspots are hand-placed buttons on top
// of the photo. Positions are percentages (x from the left, y from the
// top), so they stay in the right place when the photo resizes.
//
// A hotspot either:
//   - opens another scene  (goTo: 'scene-id'), or
//   - shows a fact          (info: 'text')
//
// No automatic object recognition is used.

const credits = {
    'cape-town-bo-kaap': {
        author: 'lumoplank',
        license: 'CC0 1.0',
        licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
        source: 'https://commons.wikimedia.org/wiki/File:Bo-Kaap,_Cape_Town_-_BoKaap3893.jpg'
    },
    'table-mountain': {
        author: 'Dietmar Rabich',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        source: 'https://commons.wikimedia.org/wiki/File:Cape_Town_(ZA),_Table_Mountain_--_2024_--_3437.jpg'
    },
    'table-mountain-plateau': {
        author: 'Dietmar Rabich',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        source: 'https://commons.wikimedia.org/wiki/File:Cape_Town_(ZA),_Table_Mountain_--_2024_--_2825.jpg'
    },
    'king-protea': {
        author: 'Derek Keats',
        license: 'CC BY 2.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
        source: 'https://commons.wikimedia.org/wiki/File:Protea_cynaroides_-_King_Protea_-_SA_national_flower_(36204827370).jpg'
    },
    'cape-sugarbird': {
        author: 'Derek Keats',
        license: 'CC BY 2.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
        source: 'https://commons.wikimedia.org/wiki/File:Cape_Sugarbird,_Promerops_cafer_at_Kirstenbosch_National_Botanical_Garden,_Cape_Town,_South_Africa._(44738890164).jpg'
    },
    'boulders-penguins': {
        author: 'Dietmar Rabich',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        source: 'https://commons.wikimedia.org/wiki/File:Simon%E2%80%99s_Town_(ZA),_Boulders_Beach,_Penguin_Colony_--_2024_--_3415.jpg'
    },
    'ndebele-art': {
        author: 'Angela Abel',
        license: 'CC BY 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
        source: 'https://commons.wikimedia.org/wiki/File:Ndebele_Architecture.jpg'
    },
    'kruger-elephant': {
        author: 'Dietmar Rabich',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        source: 'https://commons.wikimedia.org/wiki/File:Kruger_National_Park_(ZA),_Elefant_--_2024_--_0649.jpg'
    }
};

const scenes = {

    'cape-town-bo-kaap': {
        title: 'Cape Town: Bo-Kaap',
        image: 'assets/discovery/cape-town-bo-kaap.jpg',
        alt: 'Brightly painted pink, yellow and green houses on a street in Bo-Kaap, with the flat top of Table Mountain behind them under a cloudy sky.',
        text: 'Your journey begins in Bo-Kaap, one of Cape Town\'s most colourful neighbourhoods, with Table Mountain rising behind the city. Select a hotspot to explore.',
        hotspots: [
            {
                label: 'Table Mountain',
                x: 56, y: 38,
                goTo: 'table-mountain'
            },
            {
                label: 'Painted houses',
                x: 40, y: 64,
                info: 'Bo-Kaap sits on the slopes of Signal Hill and is known for its brightly painted houses and cobbled streets. It has long been home to Cape Town\'s Cape Malay community.'
            }
        ],
        related: ['ndebele-art', 'boulders-penguins', 'kruger-elephant']
    },

    'table-mountain': {
        title: 'Table Mountain',
        image: 'assets/discovery/table-mountain.jpg',
        alt: 'The grey sandstone cliffs of Table Mountain with a thick white cloud spilling over its flat top, seen from a Cape Town street with trees in the foreground.',
        text: 'Table Mountain\'s flat summit rises more than 1,000 metres above Cape Town. It is part of Table Mountain National Park.',
        hotspots: [
            {
                label: 'The "tablecloth" cloud',
                x: 46, y: 34,
                info: 'When the south-easterly wind pushes moist air up the mountain, the air cools and forms a cloud that pours over the edge. Capetonians call it the "tablecloth".'
            },
            {
                label: 'Sandstone cliffs',
                x: 22, y: 64,
                goTo: 'table-mountain-plateau'
            }
        ],
        related: ['cape-town-bo-kaap', 'boulders-penguins']
    },

    'table-mountain-plateau': {
        title: 'On Top of Table Mountain',
        image: 'assets/discovery/table-mountain-plateau.jpg',
        alt: 'Weathered grey rock formations on top of Table Mountain, surrounded by low green, yellow and orange shrubs under a blue sky with white clouds.',
        text: 'The top of the mountain is covered in rugged rock and low, tough shrubs called fynbos.',
        hotspots: [
            {
                label: 'Fynbos shrubs',
                x: 30, y: 76,
                goTo: 'king-protea'
            },
            {
                label: 'Weathered rocks',
                x: 66, y: 58,
                info: 'Table Mountain\'s upper layers are sandstone that formed hundreds of millions of years ago. Wind and rain have slowly carved it into these rough shapes.'
            }
        ],
        related: ['table-mountain', 'cape-sugarbird']
    },

    'king-protea': {
        title: 'King Protea',
        image: 'assets/discovery/king-protea.jpg',
        alt: 'Close-up of a king protea flower with pink pointed bracts around a large pale centre, against dark green leaves.',
        text: 'Fynbos is the shrubland of the Cape Floral Region, a UNESCO World Heritage Site with thousands of plant species found nowhere else. Its most famous plant, the king protea, is South Africa\'s national flower.',
        hotspots: [
            {
                label: 'Flowerhead',
                x: 45, y: 45,
                info: 'What looks like one flower is really a flowerhead made of many small flowers packed together. A king protea flowerhead can grow to about 30 centimetres across.'
            },
            {
                label: 'Pink bracts',
                x: 24, y: 26,
                info: 'The pink "petals" are actually bracts: special leaves that protect the flowers and attract visitors such as birds and insects.'
            }
        ],
        related: ['cape-sugarbird', 'table-mountain-plateau']
    },

    'cape-sugarbird': {
        title: 'Cape Sugarbird',
        image: 'assets/discovery/cape-sugarbird.jpg',
        alt: 'A brown and cream Cape sugarbird with a long, curved black bill perched on a thin plant stem.',
        text: 'Proteas have an important partner: the Cape sugarbird. This one was photographed at Kirstenbosch National Botanical Garden in Cape Town.',
        hotspots: [
            {
                label: 'Long curved bill',
                x: 53, y: 22,
                info: 'Sugarbirds use their long, curved bill to drink nectar from proteas. Pollen sticks to their heads, so they carry it from flower to flower and help new seeds form.'
            },
            {
                label: 'Fynbos specialist',
                x: 36, y: 62,
                info: 'Cape sugarbirds are found only in the fynbos of south-western South Africa, where proteas grow.'
            }
        ],
        related: ['king-protea', 'boulders-penguins']
    },

    'boulders-penguins': {
        title: 'Boulders Beach Penguins',
        image: 'assets/discovery/boulders-penguins.jpg',
        alt: 'Dozens of black and white African penguins standing on white sand at Boulders Beach, beside a large rounded boulder, with turquoise water behind.',
        text: 'Near Simon\'s Town, south of Cape Town, a colony of African penguins lives at Boulders Beach, also part of Table Mountain National Park.',
        hotspots: [
            {
                label: 'African penguins',
                x: 57, y: 60,
                info: 'African penguins are the only penguins that breed in Africa. In 2024 the IUCN Red List classified them as Critically Endangered, so colonies like this one are carefully protected.'
            },
            {
                label: 'Granite boulder',
                x: 64, y: 30,
                info: 'The beach is named after the huge granite boulders that shelter its small coves from wind and waves.'
            }
        ],
        related: ['table-mountain', 'kruger-elephant']
    },

    'ndebele-art': {
        title: 'Ndebele Painted Art',
        image: 'assets/discovery/ndebele-art.jpg',
        alt: 'Walls of a building painted with bold geometric patterns in black, white, red, yellow, blue and purple, with a red door in the centre.',
        text: 'Painted homes are part of many South African cultures. The Ndebele people are famous for bold geometric designs. This photo was taken at Lesedi Cultural Village.',
        hotspots: [
            {
                label: 'Geometric patterns',
                x: 86, y: 58,
                info: 'Ndebele designs use strong outlines, repeated shapes and bright colours. The skill has traditionally been passed down from mothers to daughters.'
            },
            {
                label: 'Painted house front',
                x: 39, y: 46,
                info: 'Patterns often frame doors and windows, turning the whole house front into a work of art. Artist Esther Mahlangu helped make this style famous around the world.'
            }
        ],
        related: ['cape-town-bo-kaap', 'kruger-elephant']
    },

    'kruger-elephant': {
        title: 'Kruger National Park',
        image: 'assets/discovery/kruger-elephant.jpg',
        alt: 'A dusty grey African elephant with its trunk curled upward, standing in a sandy dry riverbed in front of green bushes.',
        text: 'In north-eastern South Africa, Kruger National Park covers almost 20,000 square kilometres, making it one of Africa\'s largest wildlife reserves.',
        hotspots: [
            {
                label: 'African elephant',
                x: 42, y: 54,
                info: 'African bush elephants are the largest land animals on Earth. Kruger is home to thousands of them.'
            },
            {
                label: 'Trunk',
                x: 74, y: 40,
                info: 'An elephant\'s trunk is its nose and upper lip joined together. Elephants use it to breathe, smell, drink and pick things up.'
            },
            {
                label: 'Dry riverbed',
                x: 30, y: 88,
                info: 'This photo was taken in the dry riverbed of the Mutlumuvi River. Rivers like this can stop flowing in the dry season.'
            }
        ],
        related: ['boulders-penguins', 'ndebele-art']
    }

};

const START_SCENE = 'cape-town-bo-kaap';

// The trail is an array of scene ids the user has visited, in order
let trail = [START_SCENE];

const sceneImage = document.getElementById('scene-image');
const sceneHotspots = document.getElementById('scene-hotspots');
const sceneTitle = document.getElementById('scene-title');
const sceneText = document.getElementById('scene-text');
const sceneCredit = document.getElementById('scene-credit');
const hotspotInfo = document.getElementById('hotspot-info');
const hotspotList = document.getElementById('hotspot-list');
const relatedList = document.getElementById('related-list');
const trailList = document.getElementById('discover-trail');
const backButton = document.getElementById('discover-back');

// Run the right action when a hotspot is chosen
function useHotspot(hotspot) {

    if (hotspot.goTo) {
        goToScene(hotspot.goTo);
    } else {
        hotspotInfo.innerHTML = '<h3></h3><p></p>';
        hotspotInfo.querySelector('h3').textContent = hotspot.label;
        hotspotInfo.querySelector('p').textContent = hotspot.info;
    }

}

function hotspotAction(hotspot) {

    return hotspot.goTo
        ? `Explore ${scenes[hotspot.goTo].title}`
        : 'Learn more';

}

function displayHotspots(scene) {

    sceneHotspots.innerHTML = '';
    hotspotList.innerHTML = '';

    scene.hotspots.forEach(hotspot => {

        // 1. Button placed on top of the photo
        const marker = document.createElement('button');

        marker.type = 'button';
        marker.className = hotspot.goTo ? 'hotspot hotspot-explore' : 'hotspot';
        marker.style.left = `${hotspot.x}%`;
        marker.style.top = `${hotspot.y}%`;
        marker.setAttribute('aria-label', `${hotspot.label}: ${hotspotAction(hotspot)}`);
        marker.innerHTML = '<span class="hotspot-dot" aria-hidden="true"></span><span class="hotspot-label" aria-hidden="true"></span>';
        marker.querySelector('.hotspot-label').textContent = hotspot.label;

        marker.addEventListener('click', () => useHotspot(hotspot));

        sceneHotspots.appendChild(marker);

        // 2. The same choice as a list item (easy on small screens)
        const item = document.createElement('li');
        const listButton = document.createElement('button');

        listButton.type = 'button';
        listButton.className = 'hotspot-list-btn';
        listButton.innerHTML = '<strong></strong><span></span>';
        listButton.querySelector('strong').textContent = hotspot.label;
        listButton.querySelector('span').textContent = hotspotAction(hotspot);

        listButton.addEventListener('click', () => useHotspot(hotspot));

        item.appendChild(listButton);
        hotspotList.appendChild(item);

    });

}

function displayRelated(scene) {

    relatedList.innerHTML = '';

    scene.related.forEach(sceneId => {

        const relatedScene = scenes[sceneId];

        const item = document.createElement('li');

        item.innerHTML = `
            <button type="button" class="related-card">
                <img alt="" loading="lazy">
                <span></span>
            </button>
        `;

        item.querySelector('img').src = relatedScene.image;
        item.querySelector('span').textContent = relatedScene.title;

        item.querySelector('button').addEventListener('click', () => {
            goToScene(sceneId);
        });

        relatedList.appendChild(item);

    });

}

function displayTrail() {

    trailList.innerHTML = '';

    trail.forEach((sceneId, index) => {

        const item = document.createElement('li');
        const isCurrent = index === trail.length - 1;

        if (isCurrent) {
            item.textContent = scenes[sceneId].title;
            item.setAttribute('aria-current', 'step');
        } else {
            const button = document.createElement('button');
            button.type = 'button';
            button.textContent = scenes[sceneId].title;

            // Jump back to an earlier step in the trail
            button.addEventListener('click', () => {
                trail = trail.slice(0, index + 1);
                displayScene(true);
            });

            item.appendChild(button);
        }

        trailList.appendChild(item);

    });

    backButton.disabled = trail.length === 1;

}

function displayCredit(sceneId) {

    const credit = credits[sceneId];

    sceneCredit.innerHTML = 'Photo: <a target="_blank" rel="noopener"></a>, <a target="_blank" rel="noopener"></a>, via Wikimedia Commons';

    const links = sceneCredit.querySelectorAll('a');

    links[0].href = credit.source;
    links[0].textContent = credit.author;
    links[1].href = credit.licenseUrl;
    links[1].textContent = credit.license;

}

// Show the scene at the end of the trail
function displayScene(moveFocus) {

    const sceneId = trail[trail.length - 1];
    const scene = scenes[sceneId];

    sceneImage.src = scene.image;
    sceneImage.alt = scene.alt;

    sceneTitle.textContent = scene.title;
    sceneText.textContent = scene.text;
    hotspotInfo.innerHTML = '';

    displayHotspots(scene);
    displayRelated(scene);
    displayTrail();
    displayCredit(sceneId);

    document.title = `DreamTeem Global | Discover ${scene.title}`;

    // Move keyboard focus to the new heading so screen reader and
    // keyboard users know the scene changed
    if (moveFocus) {
        sceneTitle.focus();
    }

}

function goToScene(sceneId) {

    if (!scenes[sceneId]) {
        return;
    }

    trail.push(sceneId);
    displayScene(true);

}

backButton.addEventListener('click', () => {

    if (trail.length > 1) {
        trail.pop();
        displayScene(true);
    }

});

function displayCreditList() {

    const creditList = document.getElementById('credit-list');

    Object.keys(credits).forEach(sceneId => {

        const credit = credits[sceneId];
        const item = document.createElement('li');

        item.innerHTML = '<strong></strong> by <a target="_blank" rel="noopener"></a> (<a target="_blank" rel="noopener"></a>)';

        item.querySelector('strong').textContent = scenes[sceneId].title;

        const links = item.querySelectorAll('a');
        links[0].href = credit.source;
        links[0].textContent = credit.author;
        links[1].href = credit.licenseUrl;
        links[1].textContent = credit.license;

        creditList.appendChild(item);

    });

}

displayCreditList();
displayScene(false);
