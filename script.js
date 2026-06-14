const ortBtn = document.querySelector('.Ort-btn');

function moveButton(e) {
    if (e.type === 'touchstart') {
        e.preventDefault();
    }

    ortBtn.style.position = 'fixed';

    const btnWidth = ortBtn.offsetWidth;
    const btnHeight = ortBtn.offsetHeight;

    const maxX = window.innerWidth - btnWidth - 40;
    const maxY = window.innerHeight - btnHeight - 40;

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    ortBtn.style.left = randomX + 'px';
    ortBtn.style.top = randomY + 'px';
}

ortBtn.addEventListener('mouseover', moveButton);
ortBtn.addEventListener('touchstart', moveButton);
ortBtn.addEventListener('click', moveButton);

