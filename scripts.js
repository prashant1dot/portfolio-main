window.onload = function() {
    const canvas = document.getElementById('universe-bg');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let stars = Array.from({length: 400}, () => ({
        x: Math.random() * canvas.width - canvas.width/2,
        y: Math.random() * canvas.height - canvas.height/2,
        z: Math.random() * canvas.width
    }));

    function animate() {
        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const cx = canvas.width / 2;
        const cy = canvas.height / 2;

        stars.forEach(s => {
            s.z -= 5; // Speed
            if (s.z <= 0) s.z = canvas.width;

            const x = (s.x / s.z) * canvas.width + cx;
            const y = (s.y / s.z) * canvas.height + cy;
            const size = (1 - s.z / canvas.width) * 3;

            ctx.fillStyle = 'white';
            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fill();
        });
        requestAnimationFrame(animate);
    }
    animate();
};
