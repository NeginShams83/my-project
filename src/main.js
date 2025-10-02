import "./style.css";

const API_KEY = "47e5da644ef94e137a61bf00fefb5e76";

const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const weatherResultDiv = document.getElementById("weather-result");

// ----------------------------------------------------------------------

async function fetchWeather(city) {
  if (!city) {
    weatherResultDiv.innerHTML =
      '<p class="text-red-500">لطفاً نام شهر را وارد کنید.</p>';
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=fa`;

  try {
    weatherResultDiv.innerHTML = '<p class="text-blue-500">در حال جستجو...</p>';
    const response = await fetch(url);

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "شهر پیدا نشد یا خطایی رخ داد.");
    }

    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    //api
    let errorMessage = error.message;
    if (errorMessage.includes("API key")) {
      errorMessage =
        "خطا: کلید API نامعتبر است یا هنوز فعال نشده است. لطفاً صبر کنید و بعداً دوباره امتحان کنید.";
    } else if (errorMessage.includes("city not found")) {
      errorMessage = "خطا: شهر مورد نظر پیدا نشد. املای انگلیسی را بررسی کنید.";
    }

    weatherResultDiv.innerHTML = `<p class="text-red-500">خطا: ${errorMessage}</p>`;
    console.error("Fetch Error:", error);
  }
}

function displayWeather(data) {
  const { name, main, weather, wind } = data;
  const temp = Math.round(main.temp);
  const description = weather[0].description;
  const humidity = main.humidity;
  const windSpeed = (wind.speed * 3.6).toFixed(1);

  const weatherHTML = `
        <h2 class="text-4xl font-bold mb-2">${name}</h2>
        <p class="text-6xl font-extrabold my-4">${temp}°C</p>
        <p class="text-xl font-semibold text-blue-500 mb-4">${description}</p>
        
        <div class="grid grid-cols-2 gap-4 text-lg mt-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <div class="flex justify-between">
                <span>رطوبت:</span>
                <span class="font-bold">${humidity}%</span>
            </div>
            <div class="flex justify-between">
                <span>سرعت باد:</span>
                <span class="font-bold">${windSpeed} km/h</span>
            </div>
            <div class="flex justify-between">
                <span>حداکثر دما:</span>
                <span class="font-bold">${Math.round(main.temp_max)}°C</span>
            </div>
            <div class="flex justify-between">
                <span>حداقل دما:</span>
                <span class="font-bold">${Math.round(main.temp_min)}°C</span>
            </div>
        </div>
    `;

  weatherResultDiv.innerHTML = weatherHTML;
}

// ----------------------------------------------------------------------

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  fetchWeather(city);
});

cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    const city = cityInput.value.trim();
    fetchWeather(city);
  }
});
