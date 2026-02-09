
        function openPopup() { document.getElementById("popup").style.display = "flex"; }
        function closePopup() { document.getElementById("popup").style.display = "none"; }

        /* Hearts */
        // function createHearts() {
        //     const heart = document.createElement("span");
        //     heart.innerHTML = "Swetha";
        //     heart.style.left = Math.random() * 100 + "vw";
        //     heart.style.animationDuration = (5 + Math.random() * 5) + "s";
        //     document.querySelector(".hearts").appendChild(heart);
        //     setTimeout(() => heart.remove(), 10000);
        // }
        // setInterval(createHearts, 400);

        function getRandomColor() {
        return `hsl(${Math.random() * 360}, 100%, 70%)`;
    }

    function createSwetha() {
        const swetha = document.createElement("span");
        swetha.className = "swetha";
        swetha.innerHTML = "Swetha";

        swetha.style.left = Math.random() * 100 + "vw";
        swetha.style.animationDuration = (5 + Math.random() * 5) + "s";
        swetha.style.color = getRandomColor();

        document.querySelector(".hearts").appendChild(swetha);

        setTimeout(() => swetha.remove(), 10000);
    }

    setInterval(createSwetha, 400);


        /* Confetti */
        function createConfetti() {
            const conf = document.createElement("div");
            conf.className = "confetti";
            conf.style.left = Math.random() * 100 + "vw";
            conf.style.background = `hsl(${Math.random() * 360},100%,50%)`;
            document.body.appendChild(conf);
            setTimeout(() => conf.remove(), 5000);
        }
        setInterval(createConfetti, 200);
        (function () {
    let password = "i love you";   // change your password here

    let userPass = prompt("🔒 This page is private. Please enter password:");

    if (userPass !== password) {
        alert("❌ Wrong password!");
        window.location.href = "https://google.com";
    }
})();