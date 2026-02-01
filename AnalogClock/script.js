const hour_hand = document.querySelector(".hour-hand");
const min_hand = document.querySelector(".min-hand");
const sec_hand = document.querySelector(".sec-hand");

const dh = document.querySelector(".dh");
const dm = document.querySelector(".dm");
const ds = document.querySelector(".ds");
const dateBox = document.querySelector(".date");

const themeBtn = document.querySelector(".theme-btn");

function updateClock() {
    const time = new Date();

    let h = time.getHours();
    let m = time.getMinutes();
    let s = time.getSeconds();
    let ms = time.getMilliseconds();


    let hrotation = (h % 12) * 30 + m * 0.5;
    let mrotation = m * 6 + s * 0.1;
    let srotation = s * 6 + ms * 0.006;

    // hour_hand.style.transform = `rotate(${hrotation}deg)`;
    // min_hand.style.transform = `rotate(${mrotation}deg)`;
    // sec_hand.style.transform = `rotate(${srotation}deg)`;


    hour_hand.style.transform = `translateX(-50%) rotate(${hrotation}deg)`;
    min_hand.style.transform = `translateX(-50%) rotate(${mrotation}deg)`;
    sec_hand.style.transform = `translateX(-50%) rotate(${srotation}deg)`;


    
    let displayHour = h % 12 || 12;

    dh.innerHTML = displayHour < 10 ? "0" + displayHour : displayHour;
    dm.innerHTML = m < 10 ? "0" + m : m;
    ds.innerHTML = s < 10 ? "0" + s : s;

    // DATE
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    dateBox.innerHTML = `${days[time.getDay()]}, ${months[time.getMonth()]} ${time.getDate()}`;
}

// THEME TOGGLE
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");
    themeBtn.textContent =
        document.body.classList.contains("light") ? "☀️" : "🌙";
});

// RUN CLOCK
updateClock();
setInterval(updateClock, 50);
