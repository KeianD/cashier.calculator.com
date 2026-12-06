const display = document.getElementById('numpad');
const numButtons = document.querySelectorAll('.num-btn');
const del = document.getElementById('del');

 numButtons.forEach(button => {
      button.addEventListener('click', () => {
        
        display.value += button.textContent;
      });
    });
