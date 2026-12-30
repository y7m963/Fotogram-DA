

let gallery = document.getElementById('photo-gallery');

let photos = [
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

let photoHtml = '';


for (let i = 0; i < photos.length; i++) {
    let imgTag = '<img src="'+photos[i]+'" alt=""> ';
    photoHtml += '<button type="button" class="photo-thumbnail">'+imgTag+'</button>' ;
}


gallery.innerHTML = photoHtml;
