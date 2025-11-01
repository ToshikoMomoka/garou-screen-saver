   const dvd = document.getElementById("dvd");
    const speedSlider = document.getElementById("speed");
    const speedValue = document.getElementById("speedValue");

    let x = 100, y = 100;
    let dx = 2, dy = 2;

    function randomColor() {
      return `hsl(${Math.random() * 360}, 100%, 50%)`;
    }

    function animate() {
      x += dx;
      y += dy;

      const w = window.innerWidth - dvd.width;
      const h = window.innerHeight - dvd.height;

      // Bounce logic
      if (x <= 0 || x >= w) {
        dx *= -1;
        dvd.style.filter = `drop-shadow(0 0 10px ${randomColor()})`;
      }
      if (y <= 0 || y >= h) {
        dy *= -1;
        dvd.style.filter = `drop-shadow(0 0 10px ${randomColor()})`;
      }

      dvd.style.left = x + "px";
      dvd.style.top = y + "px";

      requestAnimationFrame(animate);
    }

    // Speed control
    speedSlider.addEventListener("input", () => {
      const speed = parseFloat(speedSlider.value);
      speedValue.textContent = speed.toFixed(1);
      dx = Math.sign(dx) * speed;
      dy = Math.sign(dy) * speed;
    });

    animate();