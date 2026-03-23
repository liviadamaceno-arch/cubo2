let cubo = document.querySelector('.cubo');
let scene = document.querySelector('.scene');

scene.addEventListener('mousemove', function(e) {
  let mouseX = e.clientX / window.innerWidth - 0.5;
  let mouseY = e.clientY / window.innerHeight - 0.5;

  let rotX = mouseY * 30;
  let rotY = -mouseX * 30;

  cubo.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
});