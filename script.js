// Получаем элементы из HTML.
const titleInput = document.getElementById('artifact-title');
const categoryInput = document.getElementById('artifact-category');
const imageInput = document.getElementById('artifact-image');
const addBtn = document.getElementById('add-btn');
const gallery = document.getElementById('gallery');
const searchInput = document.getElementById('search');
const tabs = document.getElementById('tabs');
const banner = document.getElementById('banner');
const modal = document.getElementById('modal');
const categoryList = [];
let count = 0;

function filterCards() {
    const value = searchInput.value.toLowerCase();
    const cards = gallery.children;
    for (let i = 0; i < cards.length; i++) {
        const category = cards[i].getAttribute('data-category');
        if (category.toLowerCase().includes(value)) {
            cards[i].classList.remove('hidden');
        } else {
            cards[i].classList.add('hidden');
        }
    }
}
searchInput.addEventListener('input', filterCards);
document.getElementById('all-btn').addEventListener('click', () => {
    searchInput.value = '';
    filterCards();
});

addBtn.addEventListener('click', function () {
    const title = titleInput.value.trim();
    const category = categoryInput.value.trim();
    const image = imageInput.value.trim();
    if (!title || !category || !image) {
        banner.classList.remove('hidden');
        return;
    }
    banner.classList.add('hidden');

    const card = document.createElement('div');
    card.classList.add('card');
    card.setAttribute('data-category', category);
    const heading = document.createElement('h2');
    heading.textContent = title;
    const text = document.createElement('p');
    text.textContent = category;
    const img = document.createElement('img');
    img.setAttribute('src', image);
    img.setAttribute('alt', title);
    img.setAttribute('loading', 'lazy');
    img.setAttribute('width', '200');
    img.setAttribute('height', '140');
    const favoriteBtn = document.createElement('button');
    favoriteBtn.textContent = 'В избранное';
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Удалить';
    card.append(img, heading, text, favoriteBtn, deleteBtn);
    gallery.appendChild(card);

    count = count + 1;
    document.getElementById('count').textContent = count;


    favoriteBtn.addEventListener('click', (event) => {
        event.stopPropagation();
        if (card.classList.contains('favorite')) {
            card.classList.remove('favorite');
            favoriteBtn.textContent = 'В избранное';
        } else {
            card.classList.add('favorite');
            favoriteBtn.textContent = 'Убрать из избранного';
        }
    });

    deleteBtn.addEventListener('click', (event) => {
        event.stopPropagation();
        card.remove();
        count = count - 1;
        document.getElementById('count').textContent = count;
    });

    card.addEventListener('mouseover', () => {
        card.classList.add('highlight');
    });

    card.addEventListener('mouseout', () => {
        card.classList.remove('highlight');
    });

    card.addEventListener('click', () => {
        document.getElementById('modal-title').textContent = title;
        document.getElementById('modal-category').textContent = 'Категория: ' + category;
        document.getElementById('modal-image').setAttribute('src', image);
        document.getElementById('modal-image').setAttribute('alt', title);
        modal.classList.remove('hidden');
    });

    if (!categoryList.includes(category.toLowerCase())) {
        categoryList.push(category.toLowerCase());
        const tab = document.createElement('button');
        tab.textContent = category;
        tabs.appendChild(tab);
        tab.addEventListener('click', () => {
            searchInput.value = category;
            
            const cards = gallery.children;
            for (let i = 0; i < cards.length; i++) {
                if (cards[i].getAttribute('data-category').toLowerCase() === category.toLowerCase()) {
                    cards[i].classList.remove('hidden');
                } else {
                    cards[i].classList.add('hidden');
                }
            }
        });
    }
    titleInput.value = '';
    categoryInput.value = '';
    imageInput.value = '';
    searchInput.value = '';
    filterCards();
});

function closeModal() {
    modal.classList.add('hidden');
}
document.getElementById('close-btn').addEventListener('click', closeModal);
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        closeModal();
    }
});

document.getElementById('theme-btn').addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
});
