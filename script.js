const toggleBtn = document.getElementById('toggle-btn');
const detailsPanel = document.getElementById('details-panel');
const quoteSection = document.getElementById('quote-section');
const btnText = document.getElementById('btn-text');
const arrowIcon = document.getElementById('arrow-icon');

async function getLocation() {
    try {
        const response = await fetch('https://ipapi.co/json/');
        const data = await response.json();
        
        if (data.city) {
            document.getElementById('location-text').textContent = `IN ${data.city.toUpperCase()}, ${data.country_code}`;
            document.getElementById('full-timezone').textContent = data.timezone;
            const tzAbbr = data.timezone.includes("Tbilisi") ? "GET" : (data.utc_offset || "UTC");
            document.getElementById('tz-short').textContent = tzAbbr;
        }
    } catch (error) {
        console.error("Ошибка геолокации:", error);
        document.getElementById('location-text').textContent = "IN TBILISI, GE";
        document.getElementById('tz-short').textContent = "GET";
        document.getElementById('full-timezone').textContent = "Evrope/Tbilisi";
    }
}

function updateApp() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    document.getElementById('hour-min').textContent = `${h}:${m}`;
    const hours = now.getHours();
    const isDay = hours >= 5 && hours < 18;
    document.body.style.backgroundImage = isDay 
        ? "url('bg-image-daytime.jpg')" 
        : "url('bg-image-nighttime.jpg')";
    
    document.getElementById('status-icon').src = isDay ? "icon-sun.svg" : "icon-moon.svg";
    document.getElementById('greeting-text').textContent = isDay 
        ? "GOOD MORNING, IT'S CURRENTLY" 
        : "GOOD EVENING, IT'S CURRENTLY";

    let dayW = now.getDay();
    document.getElementById('day-of-week').textContent = dayW === 0 ? 7 : dayW;
    
    const start = new Date(now.getFullYear(), 0, 0);
    const diff = now - start;
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay);
    document.getElementById('day-of-year').textContent = dayOfYear;
    
    document.getElementById('week-number').textContent = Math.ceil(dayOfYear / 7);
}

toggleBtn.addEventListener('click', () => {

    const isActive = detailsPanel.classList.toggle('active');
    btnText.textContent = isActive ? "LESS" : "MORE";
    arrowIcon.style.transform = isActive ? "rotate(180deg)" : "rotate(0deg)";
    
    if (isActive) {
        quoteSection.style.opacity = "0";
        setTimeout(() => { quoteSection.style.visibility = "hidden"; }, 300);
    } else {
        quoteSection.style.visibility = "visible";
        quoteSection.style.opacity = "1";
    }
});

updateApp();    
getLocation();  
setInterval(updateApp, 1000);
