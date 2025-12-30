const envelope = document.getElementById('envelope');
const letter = document.getElementById('letter');
const bg = document.getElementById('bg');
const music = document.getElementById('bgMusic');
const steps = document.querySelectorAll('.step');
const nextBtns = document.querySelectorAll('.nextBtn');
const sparkleContainer = document.querySelector('.sparkle-container');
const closeLetterBtnVideo = document.getElementById('closeLetterBtnVideo');

let currentStep = 0;

// SPARKLES
function createSparkle() {
  const sparkle = document.createElement('div');
  sparkle.classList.add('sparkle');
  sparkle.style.left = Math.random() * 100 + 'vw';
  sparkle.style.top = Math.random() * 100 + 'vh';
  sparkle.style.width = 4 + Math.random() * 4 + 'px';
  sparkle.style.height = sparkle.style.width;
  sparkle.style.opacity = 0.3 + Math.random() * 0.7;
  sparkle.style.animationDuration = 2 + Math.random() * 3 + 's';
  sparkleContainer.appendChild(sparkle);
  setTimeout(() => sparkle.remove(), 5000);
}
setInterval(() => { for(let i=0;i<5;i++) createSparkle(); }, 500);

// NEXT BUTTONS
nextBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    steps[currentStep].classList.remove('active');
    currentStep++;
    if(currentStep < steps.length){
      steps[currentStep].classList.add('active');
      letter.scrollIntoView({behavior: "smooth"});

      // Auto-play video if this is video step
      const video = steps[currentStep].querySelector('.letter-video');
      if(video){
        // Pause music on mobile
        if(/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)){
          music.pause();
        }
        video.currentTime = 0;
        video.play().catch(()=>console.log("Autoplay blocked"));
      }
    }
  });
});

// OPEN ENVELOPE
envelope.addEventListener('click', () => {
  music.play().catch(()=>console.log("Autoplay blocked."));
  bg.classList.add('blur-bg');
  const flap = envelope.querySelector('.flap');
  flap.style.transform = 'rotateX(-180deg)';
  setTimeout(() => {
    envelope.style.display = 'none';
    letter.classList.add('show');
    steps[0].classList.add('active');
    letter.scrollIntoView({behavior: "smooth"});
  }, 800);
});

// TOAST SEQUENCE
function showToastSequence(messages, callback) {
  const toastContainer = document.createElement('div');
  toastContainer.id = 'toastContainer';
  document.body.appendChild(toastContainer);

  let i = 0;
  function showNextToast() {
    if(i >= messages.length){
      toastContainer.remove();
      if(callback) callback();
      return;
    }
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = messages[i];
    toastContainer.appendChild(toast);

    toast.style.opacity = 0;
    setTimeout(() => toast.style.opacity = 1, 50);

    setTimeout(() => {
      toast.style.opacity = 0;
      setTimeout(() => {
        toast.remove();
        i++;
        showNextToast();
      }, 1500);
    }, 2000);
  }

  showNextToast();
}

// CLOSE LETTER FROM VIDEO STEP
closeLetterBtnVideo?.addEventListener('click', () => {
  // Pause video and resume music
  const video = steps[steps.length-1].querySelector('.letter-video');
  if(video){
    video.pause();
  }
  music.play().catch(()=>console.log("Autoplay blocked."));
  closeLetterAnimation();
});

// COMMON CLOSE FUNCTION
function closeLetterAnimation() {
  letter.style.animation = 'bounceClose 0.8s forwards';
  setTimeout(() => {
    steps.forEach(step => step.classList.remove('active'));
    currentStep = 0;
    letter.classList.remove('show');
    letter.style.animation = '';
    steps[0].classList.add('active');

    showToastSequence([
      "Happy New Year, Papu!",
      "Thank you for your guidance and patience.",
      "I miss your hugs and laughter in class.",
      "You’ve been the best advisor ever!",
      "This is my gift for you:)",
      "Sincerely, nathan."
    ], () => {
      envelope.style.opacity = 0;
      envelope.style.display = 'flex';
      const flap = envelope.querySelector('.flap');
      flap.style.transform = 'rotateX(0deg)';
      setTimeout(() => {
        envelope.style.transition = 'opacity 1s ease-in-out';
        envelope.style.opacity = 1;
      }, 50);
      bg.classList.remove('blur-bg');
    });
  }, 800);
}

// PAUSE BACKGROUND MUSIC WHEN VIDEO PLAYS (mobile friendly)
const videoElement = document.querySelector('.letter-video');
if(videoElement){
  videoElement.addEventListener('play', () => {
    if(/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)){
      music.pause();
    }
  });
  videoElement.addEventListener('pause', () => {
    if(/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)){
      music.play().catch(()=>console.log("Autoplay blocked"));
    }
  });
}
