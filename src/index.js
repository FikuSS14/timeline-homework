import './styles.css';
import { parseCoordinates } from './utils.js';

document.addEventListener('DOMContentLoaded', () => {
  const app = document.getElementById('app');

  let timeline = JSON.parse(localStorage.getItem('timeline')) || [];

  function renderTimeline() {
    app.innerHTML = `
      <div class="timeline">
        ${timeline.map(post => `
          <div class="post">
            <div class="post-header">
              <span class="post-date">${new Date(post.timestamp).toLocaleString()}</span>
            </div>
            <div class="post-content">${post.text}</div>
            <div class="post-coords">[${post.coords.lat.toFixed(6)}, ${post.coords.lng.toFixed(6)}]</div>
          </div>
        `).join('')}
      </div>
      <div class="input-area">
        <input type="text" id="post-input" placeholder="Напишите что-нибудь..." />
        <button id="post-btn">Send</button>
      </div>
    `;

    app.insertAdjacentHTML('beforeend', `
      <div class="modal" id="coords-modal">
        <div class="modal-content">
          <h3 class="modal-title">Укажите координаты вручную</h3>
          <input type="text" class="modal-input" id="coords-input" placeholder="Например: 51.50851, -0.12572" />
          <div class="modal-buttons">
            <button class="modal-btn cancel" id="modal-cancel">Отмена</button>
            <button class="modal-btn confirm" id="modal-confirm">Добавить</button>
          </div>
        </div>
      </div>
    `);

    const input = document.getElementById('post-input');
    const btn = document.getElementById('post-btn');
    const modal = document.getElementById('coords-modal');
    const coordsInput = document.getElementById('coords-input');
    const modalCancel = document.getElementById('modal-cancel');
    const modalConfirm = document.getElementById('modal-confirm');

    btn.addEventListener('click', handlePostSubmit);
    input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') handlePostSubmit();
    });

    modalCancel.addEventListener('click', () => {
      modal.classList.remove('active');
    });

    modalConfirm.addEventListener('click', () => {
      try {
        const coords = parseCoordinates(coordsInput.value);
        addPost(input.value, coords);
        modal.classList.remove('active');
        input.value = '';
        coordsInput.value = '';
      } catch (err) {
        alert(`Ошибка: ${err.message}`);
      }
    });

    function handlePostSubmit() {
      const text = input.value.trim();
      if (!text) return;

      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const coords = {
              lat: position.coords.latitude,
              lng: position.coords.longitude
            };
            addPost(text, coords);
            input.value = '';
          },
          (error) => {
            console.warn('Geolocation error:', error);
            modal.classList.add('active');
            coordsInput.focus();
          }
        );
      } else {
        alert('Геолокация не поддерживается вашим браузером.');
      }
    }

    function addPost(text, coords) {
      const post = {
        id: Date.now(),
        text,
        coords,
        timestamp: Date.now()
      };
      timeline.unshift(post); 
      saveAndRender();
    }

    function saveAndRender() {
      localStorage.setItem('timeline', JSON.stringify(timeline));
      renderTimeline();
    }
  }

  renderTimeline();
});