const wonders = [
    {
        name: 'Vịnh Hạ Long',
        image: 'images/1-vinh-ha-long.jpg',
        description: 'Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.'
    },
    {
        name: 'Hang Sơn Đoòng',
        image: 'images/2-son-doong.jpg',
        description: 'Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.'
    },
    {
        name: 'Thác Bản Giốc',
        image: 'images/3-thac-ban-gioc.jpg',
        description: 'Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.'
    },
    {
        name: 'Fansipan',
        image: 'images/4-fansipan.jpg',
        description: '“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.'
    },
    {
        name: 'Đồng bằng sông Cửu Long',
        image: 'images/5-mekong.jpg',
        description: 'Vựa lúa, miệt vườn sông nước trù phú miền Nam.'
    },
    {
        name: 'Động Phong Nha',
        image: 'images/6-phong-nha.jpg',
        description: 'Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.'
    }
];

const featureGrid = document.getElementById('feature-grid');

const cardTemplate = (wonder, index) => `
    <article class="feature-card">
        <img src="${wonder.image}" alt="${wonder.name}">
        <div class="card-body">
            <h2 class="card-title">${index + 1}. ${wonder.name}</h2>
            <p class="card-description">${wonder.description}</p>
        </div>
    </article>
`;

const renderWonders = () => {
    featureGrid.innerHTML = wonders.map(cardTemplate).join('');
};

renderWonders();
