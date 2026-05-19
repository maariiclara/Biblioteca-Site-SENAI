// Carrossel da netflix

const carrouselContainer = document.querySelector('.carrousel-container');
const carrouselContainer1 = document.querySelector('.carrousel-container1');
const carrouselContainer2 = document.querySelector('.carrousel-container2');
const carrouselContainer3 = document.querySelector('.carrousel-container3');
const nextButton = document.querySelector('#next');
const nextButton1 = document.querySelector('#nexte');
const nextButton2 = document.querySelector('#nexto');
const nextButton3 = document.querySelector('#nexta');

const prevButton = document.querySelector('#prev');
const prevButton1 = document.querySelector('#preve');
const prevButton2 = document.querySelector('#prevo');
const prevButton3 = document.querySelector('#preva');

// Largura de cada item (incluindo margem)
const itemWidth = document.querySelector('.carrousel-item').offsetWidth + 20;

// Eventos dos botões
nextButton.addEventListener('click', () => {
  carrouselContainer.scrollBy({
    left: itemWidth * 3, // Rola 3 itens de cada vez
    behavior: 'smooth'
  });
});

nextButton1.addEventListener('click', () => {
  carrouselContainer1.scrollBy({
    left: itemWidth * 3, // Rola 3 itens de cada vez
    behavior: 'smooth'
  });
});

nextButton2.addEventListener('click', () => {
  carrouselContainer2.scrollBy({
    left: itemWidth * 3, // Rola 3 itens de cada vez
    behavior: 'smooth'
  });
});

nextButton3.addEventListener('click', () => {
  carrouselContainer3.scrollBy({
    left: itemWidth * 3, // Rola 3 itens de cada vez
    behavior: 'smooth'
  });
});

prevButton.addEventListener('click', () => {
  carrouselContainer.scrollBy({
    left: -(itemWidth * 3), // Rola para trás 3 itens
    behavior: 'smooth'
  });
});

prevButton1.addEventListener('click', () => {
  carrouselContainer1.scrollBy({
    left: -(itemWidth * 3), // Rola para trás 3 itens
    behavior: 'smooth'
  });
});

prevButton2.addEventListener('click', () => {
  carrouselContainer2.scrollBy({
    left: -(itemWidth * 3), // Rola para trás 3 itens
    behavior: 'smooth'
  });
});

prevButton3.addEventListener('click', () => {
  carrouselContainer3.scrollBy({
    left: -(itemWidth * 3), // Rola para trás 3 itens
    behavior: 'smooth'
  });
});





document.querySelectorAll('.day').forEach(day => {
  day.addEventListener('mouseenter', () => {
    console.log(`Você passou o mouse sobre o dia ${day.textContent}`);
  });
});


// Seleciona os elementos do DOM
const eventDate = document.getElementById('event-date');
const eventInput = document.getElementById('event-input');
const addEventBtn = document.getElementById('add-event-btn');
const eventList = document.getElementById('event-list');

// Adiciona um evento de clique ao botão
addEventBtn.addEventListener('click', () => {
    const date = eventDate.value.trim(); // Obtém a data do input
    const eventText = eventInput.value.trim(); // Obtém o texto do input

    if (date === '') {
        alert('Por favor, escolha uma data!');
        return;
    }

    if (eventText === '') {
        alert('Por favor, insira um evento!');
        return;
    }

    // Cria um contêiner para a data se ela ainda não existir
    let dateContainer = document.querySelector(`[data-date="${date}"]`);
    if (!dateContainer) {
        dateContainer = document.createElement('div');
        dateContainer.setAttribute('data-date', date);
        dateContainer.innerHTML = `<h3>${date}</h3>`;
        eventList.appendChild(dateContainer);
    }

    // Cria um elemento para o evento
    const eventItem = document.createElement('div');
    eventItem.className = 'event-item';
    eventItem.innerHTML = `
        <span>${eventText}</span>
        <button class="delete-event">Excluir</button>
    `;

    // Adiciona o evento ao contêiner de data
    dateContainer.appendChild(eventItem);

    // Limpa os campos de entrada
    eventInput.value = '';
    eventDate.value = '';
});

// Adiciona a funcionalidade de exclusão de eventos
eventList.addEventListener('click', (e) => {
    if (e.target.classList.contains('delete-event')) {
        const eventItem = e.target.parentElement;
        const dateContainer = eventItem.parentElement;

        // Remove o evento
        eventItem.remove();

        // Remove o contêiner de data se não houver mais eventos
        if (dateContainer.children.length === 1) {
            dateContainer.remove();
        }
    }
});

flatpickr("#event-date", {
  dateFormat: "Y-m-d", // Formato de data
  allowInput: true,    // Permite digitação manual
});

