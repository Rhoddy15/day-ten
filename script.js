document.querySelector('.js-yes-btn').addEventListener('click', function() {
    document.querySelector('.question.container').style.display = 'none';
    document.querySelector('.teddy-kiss.container').style.display = 'block';

    const teddyMedia = document.querySelector('.teddy-kiss-video');
    if (teddyMedia.tagName === 'VIDEO') {
        teddyMedia.currentTime = 0;
        teddyMedia.play();
        teddyMedia.onended = function() {
            document.querySelector('.teddy-kiss.container').style.display = 'none';
            document.querySelector('.answer.container').style.display = 'block';
        };
    } else {
        setTimeout(function() {
            document.querySelector('.teddy-kiss.container').style.display = 'none';
            document.querySelector('.answer.container').style.display = 'block';
        }, 2500); // 
    }

});

document.querySelector('.js-replay-btn').addEventListener('click', function() {
    document.querySelector('.answer.container').style.display = 'none';
    document.querySelector('.question.container').style.display = 'block';
});