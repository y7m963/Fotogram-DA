let gallery = document.getElementById('photo-gallery');

const photos = [
    './assets/img/weitere/alaska-glacier-preview.png',
    './assets/img/weitere/rainy-neon-street-preview.png',
    './assets/img/weitere/storm-clouds-preview.png',
    './assets/img/weitere/blue-tit-preview.png',
    './assets/img/weitere/hurricane-from-space-preview.png',
    './assets/img/weitere/winter-lake-preview.png',
    './assets/img/weitere/duck-on-water-preview.png',
    './assets/img/weitere/figure-on-rock-at-sea-preview.png',
    './assets/img/weitere/snow-bunting-preview.png',
    './assets/img/weitere/snow-leopard-cubs-preview.png',
    './assets/img/weitere/sunlit-mountain-range-preview.png',
    './assets/img/weitere/frost-covered-tree-preview.png'
];

const enlargedPhotos = [
    './assets/img/01-alaska-glacier.jpg',
    './assets/img/02-rainy-neon-street.jpg',
    './assets/img/03-storm-clouds.jpg',
    './assets/img/04-blue-tit.jpg',
    './assets/img/05-hurricane-from-space.jpg',
    './assets/img/06-winter-lake.jpg',
    './assets/img/07-duck-on-water.jpg',
    './assets/img/08-figure-on-rock-at-sea.jpg',
    './assets/img/09-snow-bunting.jpg',
    './assets/img/10-snow-leopard-cubs.jpg',
    './assets/img/11-sunlit-mountain-range.jpg',
    './assets/img/12-frost-covered-tree.jpg'
];

const photosAlt = [
    'Gletscher und verschneite Berge am Wasser in Alaska',
    'Regennasse Straße mit leuchtenden Neonschildern',
    'Dunkle Gewitterwolken mit hellen Lichtstellen',
    'Blaumeise auf einem Ast',
    'Wirbel eines Hurrikans aus dem All',
    'Verschneite Berge spiegeln sich in einem See',
    'Ente auf ruhigem Wasser',
    'Person auf einem Felsen im Meer',
    'Schneeammer auf einem Felsen',
    'Junge Schneeleoparden zwischen Felsen',
    'Sonnenbeschienene Bergkette unter blauem Himmel',
    'Vereister Baum in einer Schneelandschaft'
];

let photoHtml = '';


for (let i = 0; i < photos.length; i++) {
    let imgTag = '<img src="' + photos[i] + '" alt="' + photosAlt[i] + '"> ';
    photoHtml += '<button onclick="openPhoto(' + i + ')" type="button" class="photo-thumbnail">' + imgTag + '</button>';
}


function openPhoto(number) {
    let enlargedView = document.getElementById('big-photo');
    enlargedView.innerHTML = '<img src="' + enlargedPhotos[number] + '" alt="' + photosAlt[number] + '">'
    console.log(number)
}


gallery.innerHTML = photoHtml;
