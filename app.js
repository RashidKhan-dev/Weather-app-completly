const weatherCodes = {
  0:  { desc: 'Saaf Aasmaan', icon: 'clear', dayNight: true },
  1:  { desc: 'Musaad Saaf', icon: 'clear', dayNight: true },
  2:  { desc: 'Thoda Baadal', icon: 'partly_cloudy', dayNight: true },
  3:  { desc: 'Baadli', icon: 'cloudy', dayNight: false },
  45: { desc: 'Dhund', icon: 'fog', dayNight: false },
  48: { desc: 'Thandi Dhund', icon: 'fog', dayNight: false },
  51: { desc: 'Halki Bahaar', icon: 'drizzle', dayNight: false },
  53: { desc: 'Bahaar', icon: 'drizzle', dayNight: false },
  55: { desc: 'Zyada Bahaar', icon: 'rain', dayNight: false },
  56: { desc: 'Thandi Bahaar', icon: 'rain', dayNight: false },
  57: { desc: 'Zyada Thandi Bahaar', icon: 'rain', dayNight: false },
  61: { desc: 'Halki Barish', icon: 'rain', dayNight: false },
  63: { desc: 'Barish', icon: 'rain', dayNight: false },
  65: { desc: 'Tez Barish', icon: 'rain', dayNight: false },
  66: { desc: 'Thandi Barish', icon: 'rain', dayNight: false },
  67: { desc: 'Zyada Thandi Barish', icon: 'rain', dayNight: false },
  71: { desc: 'Halki Barf', icon: 'snow', dayNight: false },
  73: { desc: 'Barf Girti Hai', icon: 'snow', dayNight: false },
  75: { desc: 'Zyada Barf', icon: 'snow', dayNight: false },
  77: { desc: 'Barf Ke Daane', icon: 'snow', dayNight: false },
  80: { desc: 'Halki Barish', icon: 'rain', dayNight: false },
  81: { desc: 'Barish Phootna', icon: 'rain', dayNight: false },
  82: { desc: 'Tez Barish Phootna', icon: 'rain', dayNight: false },
  85: { desc: 'Halki Barf Phootna', icon: 'snow', dayNight: false },
  86: { desc: 'Zyada Barf Phootna', icon: 'snow', dayNight: false },
  95: { desc: 'Badal Bijli', icon: 'thunder', dayNight: false },
  96: { desc: 'Olay Aur Bijli', icon: 'thunder', dayNight: false },
  99: { desc: 'Zyada Olay Aur Bijli', icon: 'thunder', dayNight: false }
};

const $ = id => document.getElementById(id);
const searchInput = $('searchInput');
const searchBtn = $('searchBtn');
const geoBtn = $('geoBtn');
const suggestionsEl = $('suggestions');
const loader = $('loader');
const toastEl = $('toast');
const toastMsg = $('toastMsg');
const bgGradient = $('bgGradient');
const rainContainer = $('rainContainer');
const snowContainer = $('snowContainer');
const lightningOverlay = $('lightningOverlay');

let lightningInterval = null;
let searchTimeout = null;
function createParticles() {
  const container = $('particles');
  container.innerHTML = '';
  for (let i = 0; i < 25; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 3 + 1;
    p.style.width = size + 'px';
    p.style.height = size + 'px';
    p.style.left = Math.random() * 100 + '%';
    p.style.animationDuration = (Math.random() * 15 + 10) + 's';
    p.style.animationDelay = (Math.random() * 10) + 's';
    container.appendChild(p);
  }
}
createParticles();
function showToast(msg) {
  toastMsg.textContent = msg;
  toastEl.classList.add('show');
  setTimeout(() => toastEl.classList.remove('show'), 3500);
}
function generateWeatherIcon(iconType, isDay) {
  let html = '';

  switch(iconType) {
    case 'clear':
      if (isDay) {
        html = '<div class="sun-icon"><div class="sun-rays">';
        for (let i = 0; i < 12; i++) {
          html += `<div class="sun-ray" style="transform:rotate(${i*30}deg)"></div>`;
        }
        html += '</div><div class="sun-core"></div></div>';
      } else {
        html = '<div class="moon-icon">';
        html += '<div class="moon-core"><div class="moon-crater"></div><div class="moon-crater"></div><div class="moon-crater"></div></div>';
 
        const starPositions = [[20,25],[140,30],[30,120],[130,110],[80,15],[15,80],[145,70]];
        starPositions.forEach((pos, i) => {
          html += `<div class="star" style="left:${pos[0]}px;top:${pos[1]}px;animation-delay:${i*0.3}s"></div>`;
        });
        html += '</div>';
      }
      break;

    case 'partly_cloudy':
      if (isDay) {
        html = '<div class="sun-icon" style="transform:translate(20px,-15px) scale(0.7)">';
        html += '<div class="sun-rays">';
        for (let i = 0; i < 12; i++) {
          html += `<div class="sun-ray" style="transform:rotate(${i*30}deg)"></div>`;
        }
        html += '</div><div class="sun-core"></div></div>';
      } else {
        html = '<div class="moon-icon" style="transform:translate(20px,-15px) scale(0.65)">';
        html += '<div class="moon-core"><div class="moon-crater"></div><div class="moon-crater"></div><div class="moon-crater"></div></div>';
        html += '</div>';
      }
      html += '<div class="cloud-icon" style="transform:translate(10px,15px)"><div class="cloud-body"></div></div>';
      break;

    case 'cloudy':
      html = '<div class="cloud-icon" style="transform:translate(-10px,-5px) scale(0.75);opacity:0.5"><div class="cloud-body"></div></div>';
      html += '<div class="cloud-icon" style="transform:translate(10px,10px)"><div class="cloud-body"></div></div>';
      break;

    case 'fog':
      html = '<div class="fog-lines"><div class="fog-line"></div><div class="fog-line"></div><div class="fog-line"></div><div class="fog-line"></div></div>';
      break;

    case 'drizzle':
      html = '<div class="cloud-icon" style="transform:translateY(-15px)"><div class="cloud-body"></div></div>';
      html += '<div class="icon-rain">';
      for (let i = 0; i < 5; i++) {
        html += `<div class="icon-raindrop" style="left:${10+i*15}px;animation-delay:${i*0.15}s;height:8px;"></div>`;
      }
      html += '</div>';
      break;

    case 'rain':
      html = '<div class="cloud-icon" style="transform:translateY(-18px)"><div class="cloud-body cloud-dark"></div></div>';
      html += '<div class="icon-rain">';
      for (let i = 0; i < 8; i++) {
        html += `<div class="icon-raindrop" style="left:${5+i*9}px;animation-delay:${i*0.1}s;"></div>`;
      }
      html += '</div>';
      break;

    case 'snow':
      html = '<div class="cloud-icon" style="transform:translateY(-18px)"><div class="cloud-body"></div></div>';
      html += '<div class="icon-snow">';
      for (let i = 0; i < 7; i++) {
        html += `<div class="icon-snowflake-anim" style="left:${5+i*10}px;animation-delay:${i*0.2}s;"></div>`;
      }
      html += '</div>';
      break;

    case 'thunder':
      html = '<div class="cloud-icon" style="transform:translateY(-18px)"><div class="cloud-body cloud-dark"></div></div>';
      html += '<div class="lightning-bolt"><i class="fas fa-bolt"></i></div>';
      html += '<div class="icon-rain">';
      for (let i = 0; i < 6; i++) {
        html += `<div class="icon-raindrop" style="left:${8+i*12}px;animation-delay:${i*0.12}s;"></div>`;
      }
      html += '</div>';
      break;
  }
  return html;
}
function getSmallIcon(code, isDay) {
  const info = weatherCodes[code] || weatherCodes[0];
  const icon = info.icon;
  const d = isDay;

  switch(icon) {
    case 'clear': return d ? '☀️' : '🌙';
    case 'partly_cloudy': return d ? '⛅' : '☁️';
    case 'cloudy': return '☁️';
    case 'fog': return '🌫️';
    case 'drizzle': return '🌦️';
    case 'rain': return '🌧️';
    case 'snow': return '🌨️';
    case 'thunder': return '⛈️';
    default: return d ? '☀️' : '🌙';
  }
}

function setBackground(iconType, isDay) {
  bgGradient.className = 'bg-gradient';

  if (iconType === 'clear' || iconType === 'partly_cloudy') {
    bgGradient.classList.add(isDay ? 'clear-day' : 'clear-night');
  } else if (iconType === 'cloudy') {
    bgGradient.classList.add('cloudy');
  } else if (iconType === 'rain' || iconType === 'drizzle') {
    bgGradient.classList.add('rainy');
  } else if (iconType === 'snow') {
    bgGradient.classList.add('snowy');
  } else if (iconType === 'thunder') {
    bgGradient.classList.add('thunder');
  } else if (iconType === 'fog') {
    bgGradient.classList.add('foggy');
  }
  rainContainer.classList.toggle('active', iconType === 'rain' || iconType === 'drizzle' || iconType === 'thunder');
  if (rainContainer.classList.contains('active')) {
    rainContainer.innerHTML = '';
    const count = iconType === 'thunder' ? 100 : 60;
    for (let i = 0; i < count; i++) {
      const drop = document.createElement('div');
      drop.className = 'raindrop';
      drop.style.left = Math.random() * 100 + '%';
      drop.style.height = (Math.random() * 20 + 15) + 'px';
      drop.style.animationDuration = (Math.random() * 0.5 + 0.5) + 's';
      drop.style.animationDelay = (Math.random() * 2) + 's';
      rainContainer.appendChild(drop);
    }
  } else {
    rainContainer.innerHTML = '';
  }

  snowContainer.classList.toggle('active', iconType === 'snow');
  if (snowContainer.classList.contains('active')) {
    snowContainer.innerHTML = '';
    for (let i = 0; i < 60; i++) {
      const flake = document.createElement('div');
      flake.className = 'snowflake';
      const size = Math.random() * 4 + 2;
      flake.style.width = size + 'px';
      flake.style.height = size + 'px';
      flake.style.left = Math.random() * 100 + '%';
      flake.style.animationDuration = (Math.random() * 3 + 3) + 's';
      flake.style.animationDelay = (Math.random() * 4) + 's';
      snowContainer.appendChild(flake);
    }
  } else {
    snowContainer.innerHTML = '';
  }
  if (lightningInterval) clearInterval(lightningInterval);
  if (iconType === 'thunder') {
    lightningInterval = setInterval(() => {
      if (Math.random() > 0.5) {
        lightningOverlay.classList.add('flash');
        setTimeout(() => lightningOverlay.classList.remove('flash'), 80);
        setTimeout(() => {
          lightningOverlay.classList.add('flash');
          setTimeout(() => lightningOverlay.classList.remove('flash'), 50);
        }, 150);
      }
    }, 3000);
  }
}
function windDirText(deg) {
  const dirs = ['Shamal','Shamal-Maghrib','Maghrib','Junoob-Maghrib','Junoob','Junoob-Sharq','Sharq','Shamal-Sharq'];
  return dirs[Math.round(deg / 45) % 8];
}
async function fetchWeather(lat, lon, cityName) {
  loader.classList.remove('hidden');

  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,wind_direction_10m,pressure_msl,cloud_cover,is_day&hourly=temperature_2m,weather_code,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_sum,wind_speed_10m_max&timezone=auto&forecast_days=7`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('API error');
    const data = await res.json();

    renderWeather(data, cityName);
  } catch(e) {
    showToast('Mausam laane mein masla aaya, dobara koshish karo');
  } finally {
    loader.classList.add('hidden');
  }
}
function renderWeather(data, cityName) {
  const c = data.current;
  const d = data.daily;
  const h = data.hourly;
  const isDay = c.is_day === 1;
  const code = c.weather_code;
  const info = weatherCodes[code] || weatherCodes[0];
  setBackground(info.icon, isDay);
  $('cityName').textContent = cityName;
  const now = new Date();
  const days = ['Itwaar','Peer','Mangal','Budh','Jumeraat','Jumma','Hafta'];
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  $('dateTime').innerHTML = `<i class="far fa-clock"></i> ${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()} &mdash; ${now.toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit'})}`;

  $('weatherIconMain').innerHTML = generateWeatherIcon(info.icon, isDay);
  $('tempDisplay').innerHTML = `${Math.round(c.temperature_2m)}<span class="degree">&deg;C</span>`;
  $('weatherDesc').textContent = info.desc;
  $('tempRange').innerHTML = `<span><i class="fas fa-arrow-up"></i> <span class="hi">${Math.round(d.temperature_2m_max[0])}</span>&deg;</span><span><i class="fas fa-arrow-down"></i> <span class="lo">${Math.round(d.temperature_2m_min[0])}</span>&deg;</span>`;

  $('feelsLike').innerHTML = `${Math.round(c.apparent_temperature)}&deg;`;
  const diff = c.apparent_temperature - c.temperature_2m;
  if (diff > 3) $('feelsDesc').textContent = 'Garmi zyada lag rahi hai';
  else if (diff < -3) $('feelsDesc').textContent = 'Sardi zyada lag rahi hai';
  else $('feelsDesc').textContent = 'Normal mehsoos ho raha hai';
  $('humidity').textContent = c.relative_humidity_2m + '%';
  $('humidityBar').style.width = c.relative_humidity_2m + '%';

  $('windSpeed').textContent = `${Math.round(c.wind_speed_10m * 3.6)} km/h`;
  $('windArrow').style.transform = `rotate(${c.wind_direction_10m}deg)`;

  $('pressure').textContent = `${Math.round(c.pressure_msl)} hPa`;
  if (c.pressure_msl > 1020) $('pressureDesc').textContent = 'Uncha dabao - Saaf mausam';
  else if (c.pressure_msl < 1000) $('pressureDesc').textContent = 'Neecha dabao - Barish ka imkan';
  else $('pressureDesc').textContent = 'Dabao normal hai';

  const sunrise = new Date(d.sunrise[0]);
  const sunset = new Date(d.sunset[0]);
  $('sunrise').textContent = sunrise.toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit'});
  $('sunriseTime').innerHTML = `<i class="fas fa-arrow-up" style="color:var(--accent);font-size:10px"></i> ${sunrise.toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit'})}`;
  $('sunsetTime').innerHTML = `${sunset.toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit'})} <i class="fas fa-arrow-down" style="color:#38bdf8;font-size:10px"></i>`;

  const sunNow = now.getTime();
  const sunRiseMs = sunrise.getTime();
  const sunSetMs = sunset.getTime();
  let sunPct = 0;
  if (sunNow >= sunRiseMs && sunNow <= sunSetMs) {
    sunPct = ((sunNow - sunRiseMs) / (sunSetMs - sunRiseMs)) * 100;
  } else if (sunNow > sunSetMs) {
    sunPct = 100;
  }
  $('sunProgress').style.width = sunPct + '%';
  const vis = Math.max(1, 20 - (c.cloud_cover * 0.18));
  $('visibility').textContent = vis.toFixed(1) + ' km';
  if (vis > 15) $('visDesc').textContent = 'Bahut achi nazar';
  else if (vis > 8) $('visDesc').textContent = 'Nazar theek hai';
  else $('visDesc').textContent = 'Kam nazar aa rahi';

  renderHourly(h, now);

  renderDaily(d);
  $('appContainer').style.opacity = '1';
  $('appContainer').style.transition = 'opacity 0.6s ease';
}

function renderHourly(hourlyData, now) {
  const container = $('hourlyScroll');
  container.innerHTML = '';

  const currentHourIndex = hourlyData.time.findIndex(t => new Date(t) >= now);
  const startIdx = Math.max(0, currentHourIndex - 1);
  const endIdx = Math.min(hourlyData.time.length, startIdx + 25);

  for (let i = startIdx; i < endIdx; i++) {
    const time = new Date(hourlyData.time[i]);
    const temp = Math.round(hourlyData.temperature_2m[i]);
    const code = hourlyData.weather_code[i];
    const isDayH = hourlyData.is_day[i] === 1;
    const isNow = i === currentHourIndex;

    const item = document.createElement('div');
    item.className = 'hourly-item' + (isNow ? ' now' : '');
    item.style.animationDelay = ((i - startIdx) * 0.04) + 's';

    const timeLabel = isNow ? 'Abhi' : time.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'});

    item.innerHTML = `
      <div class="time">${timeLabel}</div>
      <span class="h-icon" style="animation-delay:${(i-startIdx)*0.15}s">${getSmallIcon(code, isDayH)}</span>
      <div class="h-temp">${temp}&deg;</div>
    `;
    container.appendChild(item);
  }
}
function renderDaily(dailyData) {
  const container = $('dailyList');
  container.innerHTML = '';

  const dayNames = ['Itwaar','Peer','Mangal','Budh','Jumeraat','Jumma','Hafta'];
  const allMax = Math.max(...dailyData.temperature_2m_max);
  const allMin = Math.min(...dailyData.temperature_2m_min);
  const range = allMax - allMin || 1;

  for (let i = 0; i < dailyData.time.length; i++) {
    const date = new Date(dailyData.time[i] + 'T00:00:00');
    const dayName = i === 0 ? 'Aaj' : dayNames[date.getDay()];
    const code = dailyData.weather_code[i];
    const hi = Math.round(dailyData.temperature_2m_max[i]);
    const lo = Math.round(dailyData.temperature_2m_min[i]);
    const info = weatherCodes[code] || weatherCodes[0];

    const left = ((lo - allMin) / range) * 100;
    const width = ((hi - lo) / range) * 100;

    const item = document.createElement('div');
    item.className = 'daily-item';
    item.style.animationDelay = (i * 0.06) + 's';

    item.innerHTML = `
      <div class="day-name">${dayName}</div>
      <span class="d-icon">${getSmallIcon(code, true)}</span>
      <div class="d-desc">${info.desc}</div>
      <div class="d-temps">
        <span class="d-lo">${lo}&deg;</span>
        <div class="temp-bar-container">
          <div class="temp-bar" style="width:${Math.max(10, width)}%;margin-left:${left}%"></div>
        </div>
        <span class="d-hi">${hi}&deg;</span>
      </div>
    `;
    container.appendChild(item);
  }
}
async function searchCity(query) {
  if (!query || query.length < 2) {
    suggestionsEl.classList.remove('show');
    return;
  }
  try {
    const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=6&language=en`);
    const data = await res.json();
    if (data.results && data.results.length > 0) {
      renderSuggestions(data.results);
    } else {
      suggestionsEl.classList.remove('show');
    }
  } catch(e) {
  }
}

function renderSuggestions(results) {
  suggestionsEl.innerHTML = '';
  results.forEach(r => {
    const item = document.createElement('div');
    item.className = 'suggestion-item';
    item.setAttribute('role', 'option');
    const country = r.country || '';
    const admin = r.admin1 || '';
    const label = `${r.name}, ${admin ? admin + ', ' : ''}${country}`;
    item.innerHTML = `<i class="fas fa-location-dot"></i> ${label}`;
    item.addEventListener('click', () => {
      suggestionsEl.classList.remove('show');
      searchInput.value = r.name;
      fetchWeather(r.latitude, r.longitude, label);
    });
    suggestionsEl.appendChild(item);
  });
  suggestionsEl.classList.add('show');
}
searchInput.addEventListener('input', () => {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => searchCity(searchInput.value.trim()), 350);
});

searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    suggestionsEl.classList.remove('show');
    searchCity(searchInput.value.trim());
    setTimeout(() => {
      const first = suggestionsEl.querySelector('.suggestion-item');
      if (first) first.click();
      else showToast('Shehar nahi mila, sahi naam likho');
    }, 500);
  }
});

searchBtn.addEventListener('click', () => {
  suggestionsEl.classList.remove('show');
  searchCity(searchInput.value.trim());
  setTimeout(() => {
    const first = suggestionsEl.querySelector('.suggestion-item');
    if (first) first.click();
    else showToast('Shehar nahi mila, sahi naam likho');
  }, 500);
});
document.querySelectorAll('.quick-city').forEach(btn => {
  btn.addEventListener('click', () => {
    const city = btn.dataset.city;
    searchInput.value = city;
    searchCity(city);
    setTimeout(() => {
      const first = suggestionsEl.querySelector('.suggestion-item');
      if (first) first.click();
    }, 500);
  });
});
geoBtn.addEventListener('click', () => {
  if (!navigator.geolocation) {
    showToast('Aapki browser location support nahi karti');
    return;
  }
  loader.classList.remove('hidden');
  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      const { latitude, longitude } = pos.coords;
      try {
        const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=&count=1`);
      
        fetchWeather(latitude, longitude, 'Aapki Location');
      } catch(e) {
        fetchWeather(latitude, longitude, 'Aapki Location');
      }
    },
    (err) => {
      loader.classList.add('hidden');
      showToast('Location access deny ki gayi, settings check karo');
    },
    { enableHighAccuracy: true, timeout: 10000 }
  );
});
document.addEventListener('click', (e) => {
  if (!e.target.closest('.search-section')) {
    suggestionsEl.classList.remove('show');
  }
});
async function init() {
  try {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const { latitude, longitude } = pos.coords;
          try {
            const geoRes = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json&accept-language=ur`);
            const geoData = await geoRes.json();
            const name = geoData.address?.city || geoData.address?.town || geoData.address?.village || geoData.address?.state || 'Aapki Location';
            const country = geoData.address?.country || '';
            fetchWeather(latitude, longitude, `${name}, ${country}`);
          } catch(e) {
            fetchWeather(latitude, longitude, 'Aapki Location');
          }
        },
        () => {
          loadDefaultCity();
        },
        { enableHighAccuracy: false, timeout: 5000 }
      );
    } else {
      loadDefaultCity();
    }
  } catch(e) {
    loadDefaultCity();
  }
}

function loadDefaultCity() {
  searchCity('Islamabad');
  setTimeout(() => {
    const first = suggestionsEl.querySelector('.suggestion-item');
    if (first) first.click();
    else fetchWeather(33.6844, 73.0479, 'Islamabad, Pakistan');
  }, 800);
}

init();
