export{};

interface MenuItem {
  name: string;
  image_url: string;
}

let allMenu: MenuItem[] = [];

async function fetchMenu(keyword:string = '') {
  try {
    const api = await fetch('https://wpu-cafe.vercel.app/api/menu?search=' + keyword);
    if (!api.ok) {
      throw new Error('API Salah');
    }
    const apiJSON = await api.json();
    allMenu = apiJSON.data;
    showMenu(allMenu);
  } catch (error) {
    console.error((error as Error).message);
  }
}

fetchMenu();

function showMenu(itemMenu: MenuItem[]) {
  const menuList = document.querySelector('#menu-list')!;
  menuList.innerHTML = '';

  itemMenu.forEach(item => {
    const cards = document.createElement('div');
    cards.classList.add('menu-card');

    const image = document.createElement('img');
    image.src = item.image_url;
    image.alt = item.name;
    cards.appendChild(image);

    const title = document.createElement('h2');
    title.textContent = item.name;
    cards.appendChild(title);

    menuList.appendChild(cards);
  })
};

const searchForm = document.querySelector<HTMLFormElement>('#search-form')!;
const searchInput = document.querySelector<HTMLInputElement>('#search-input')!;
searchForm.addEventListener('submit', event => {
  event.preventDefault();
  const lowerCase = searchInput.value.toLowerCase();
  fetchMenu(lowerCase);
});