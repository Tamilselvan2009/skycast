/* ==========================================================================
   SkyCast — Simple Weather Forecast Viewer
   - Stores mock weather data in a JavaScript array (`mockWeatherData`)
   - Accepts city name input with instant suggestions & quick city pills
   - Updates weather details & 5-day forecast cards dynamically using the DOM
   ========================================================================== */

'use strict';

// 1. JavaScript Array Storing Mock Weather Data
const mockWeatherData = [
  {
    city: 'Chennai',
    country: 'India',
    timezone: 'Asia/Kolkata',
    tempC: 29,
    feelsLikeC: 33,
    highC: 31,
    lowC: 24,
    condition: 'Partly Cloudy & Warm',
    theme: 'partly-cloudy',
    iconType: 'partly-cloudy',
    humidity: 74,
    windKmh: 18,
    rainChance: 25,
    tipIcon: '💧',
    tipText: 'Warm and humid today — wear light clothes and carry drinking water.',
    dayparts: [
      { label: 'Morning', time: '8:00 AM', tempC: 26, iconType: 'partly-cloudy', note: 'Warm breeze' },
      { label: 'Afternoon', time: '1:00 PM', tempC: 31, iconType: 'sunny', note: 'Bright & muggy' },
      { label: 'Evening', time: '6:00 PM', tempC: 28, iconType: 'partly-cloudy', note: 'Pleasant breeze' },
      { label: 'Night', time: '10:00 PM', tempC: 25, iconType: 'cloudy', note: 'Mild & calm' }
    ],
    forecast: [
      { dayOffset: 1, condition: 'Warm Sunshine', iconType: 'sunny', highC: 32, lowC: 25, rainChance: 15 },
      { dayOffset: 2, condition: 'Partly Cloudy', iconType: 'partly-cloudy', highC: 31, lowC: 24, rainChance: 25 },
      { dayOffset: 3, condition: 'Light Showers', iconType: 'rainy', highC: 29, lowC: 24, rainChance: 65 },
      { dayOffset: 4, condition: 'Thunderstorms', iconType: 'stormy', highC: 28, lowC: 23, rainChance: 75 },
      { dayOffset: 5, condition: 'Partly Sunny', iconType: 'partly-cloudy', highC: 30, lowC: 24, rainChance: 20 }
    ]
  },
  {
    city: 'New Delhi',
    country: 'India',
    timezone: 'Asia/Kolkata',
    tempC: 23,
    feelsLikeC: 22,
    highC: 25,
    lowC: 11,
    condition: 'Clear & Sunny',
    theme: 'sunny',
    iconType: 'sunny',
    humidity: 44,
    windKmh: 11,
    rainChance: 5,
    tipIcon: '🧥',
    tipText: 'Sunny afternoon, cool night — keep a light jacket for the evening.',
    dayparts: [
      { label: 'Morning', time: '8:00 AM', tempC: 14, iconType: 'sunny', note: 'Crisp & cool' },
      { label: 'Afternoon', time: '1:00 PM', tempC: 25, iconType: 'sunny', note: 'Bright & pleasant' },
      { label: 'Evening', time: '6:00 PM', tempC: 19, iconType: 'sunny', note: 'Cooling down' },
      { label: 'Night', time: '10:00 PM', tempC: 13, iconType: 'cloudy', note: 'Chilly night' }
    ],
    forecast: [
      { dayOffset: 1, condition: 'Clear Sky', iconType: 'sunny', highC: 25, lowC: 11, rainChance: 5 },
      { dayOffset: 2, condition: 'Sunny & Mild', iconType: 'sunny', highC: 26, lowC: 12, rainChance: 10 },
      { dayOffset: 3, condition: 'Light Clouds', iconType: 'partly-cloudy', highC: 24, lowC: 11, rainChance: 15 },
      { dayOffset: 4, condition: 'Bright & Cool', iconType: 'sunny', highC: 23, lowC: 10, rainChance: 5 },
      { dayOffset: 5, condition: 'Sunny Sky', iconType: 'sunny', highC: 24, lowC: 11, rainChance: 5 }
    ]
  },
  {
    city: 'Mumbai',
    country: 'India',
    timezone: 'Asia/Kolkata',
    tempC: 31,
    feelsLikeC: 34,
    highC: 33,
    lowC: 24,
    condition: 'Warm & Breezy',
    theme: 'sunny',
    iconType: 'sunny',
    humidity: 66,
    windKmh: 16,
    rainChance: 10,
    tipIcon: '🕶️',
    tipText: 'Sunny coastal weather — sunglasses and sunscreen are helpful outdoors.',
    dayparts: [
      { label: 'Morning', time: '8:00 AM', tempC: 26, iconType: 'sunny', note: 'Warm start' },
      { label: 'Afternoon', time: '1:00 PM', tempC: 33, iconType: 'sunny', note: 'Hot & sunny' },
      { label: 'Evening', time: '6:00 PM', tempC: 29, iconType: 'partly-cloudy', note: 'Sea breeze' },
      { label: 'Night', time: '10:00 PM', tempC: 26, iconType: 'partly-cloudy', note: 'Warm evening' }
    ],
    forecast: [
      { dayOffset: 1, condition: 'Sunny & Warm', iconType: 'sunny', highC: 33, lowC: 24, rainChance: 10 },
      { dayOffset: 2, condition: 'Partly Cloudy', iconType: 'partly-cloudy', highC: 32, lowC: 24, rainChance: 15 },
      { dayOffset: 3, condition: 'Sunny Sky', iconType: 'sunny', highC: 33, lowC: 25, rainChance: 10 },
      { dayOffset: 4, condition: 'Coastal Breeze', iconType: 'partly-cloudy', highC: 31, lowC: 24, rainChance: 20 },
      { dayOffset: 5, condition: 'Clear & Warm', iconType: 'sunny', highC: 32, lowC: 24, rainChance: 10 }
    ]
  },
  {
    city: 'Bengaluru',
    country: 'India',
    timezone: 'Asia/Kolkata',
    tempC: 24,
    feelsLikeC: 24,
    highC: 26,
    lowC: 17,
    condition: 'Pleasant & Partly Cloudy',
    theme: 'partly-cloudy',
    iconType: 'partly-cloudy',
    humidity: 60,
    windKmh: 14,
    rainChance: 20,
    tipIcon: '🚶',
    tipText: 'Comfortable weather all day — great for walking or outdoor plans.',
    dayparts: [
      { label: 'Morning', time: '8:00 AM', tempC: 19, iconType: 'partly-cloudy', note: 'Fresh & cool' },
      { label: 'Afternoon', time: '1:00 PM', tempC: 26, iconType: 'partly-cloudy', note: 'Mild warmth' },
      { label: 'Evening', time: '6:00 PM', tempC: 22, iconType: 'cloudy', note: 'Cool breeze' },
      { label: 'Night', time: '10:00 PM', tempC: 18, iconType: 'cloudy', note: 'Light chill' }
    ],
    forecast: [
      { dayOffset: 1, condition: 'Partly Cloudy', iconType: 'partly-cloudy', highC: 26, lowC: 17, rainChance: 20 },
      { dayOffset: 2, condition: 'Light Drizzle', iconType: 'rainy', highC: 24, lowC: 17, rainChance: 55 },
      { dayOffset: 3, condition: 'Pleasant Sun', iconType: 'sunny', highC: 27, lowC: 16, rainChance: 10 },
      { dayOffset: 4, condition: 'Partly Cloudy', iconType: 'partly-cloudy', highC: 26, lowC: 17, rainChance: 15 },
      { dayOffset: 5, condition: 'Clear & Mild', iconType: 'sunny', highC: 27, lowC: 17, rainChance: 10 }
    ]
  },
  {
    city: 'Hyderabad',
    country: 'India',
    timezone: 'Asia/Kolkata',
    tempC: 27,
    feelsLikeC: 27,
    highC: 29,
    lowC: 18,
    condition: 'Mostly Sunny',
    theme: 'sunny',
    iconType: 'sunny',
    humidity: 48,
    windKmh: 12,
    rainChance: 10,
    tipIcon: '☀️',
    tipText: 'Dry and sunny daytime with a comfortable cool evening.',
    dayparts: [
      { label: 'Morning', time: '8:00 AM', tempC: 20, iconType: 'sunny', note: 'Fresh air' },
      { label: 'Afternoon', time: '1:00 PM', tempC: 29, iconType: 'sunny', note: 'Warm & dry' },
      { label: 'Evening', time: '6:00 PM', tempC: 25, iconType: 'partly-cloudy', note: 'Comfortable' },
      { label: 'Night', time: '10:00 PM', tempC: 20, iconType: 'cloudy', note: 'Calm & cool' }
    ],
    forecast: [
      { dayOffset: 1, condition: 'Sunny Sky', iconType: 'sunny', highC: 30, lowC: 18, rainChance: 10 },
      { dayOffset: 2, condition: 'Partly Cloudy', iconType: 'partly-cloudy', highC: 29, lowC: 19, rainChance: 15 },
      { dayOffset: 3, condition: 'Warm Sunshine', iconType: 'sunny', highC: 30, lowC: 18, rainChance: 10 },
      { dayOffset: 4, condition: 'Light Breeze', iconType: 'partly-cloudy', highC: 28, lowC: 18, rainChance: 15 },
      { dayOffset: 5, condition: 'Clear Sky', iconType: 'sunny', highC: 29, lowC: 17, rainChance: 5 }
    ]
  },
  {
    city: 'Kolkata',
    country: 'India',
    timezone: 'Asia/Kolkata',
    tempC: 26,
    feelsLikeC: 27,
    highC: 28,
    lowC: 18,
    condition: 'Mild & Clear',
    theme: 'partly-cloudy',
    iconType: 'partly-cloudy',
    humidity: 62,
    windKmh: 10,
    rainChance: 15,
    tipIcon: '🌤️',
    tipText: 'Comfortable temperatures with gentle winds — easy day for travel.',
    dayparts: [
      { label: 'Morning', time: '8:00 AM', tempC: 20, iconType: 'partly-cloudy', note: 'Light mist' },
      { label: 'Afternoon', time: '1:00 PM', tempC: 28, iconType: 'sunny', note: 'Pleasant warmth' },
      { label: 'Evening', time: '6:00 PM', tempC: 23, iconType: 'partly-cloudy', note: 'Calm air' },
      { label: 'Night', time: '10:00 PM', tempC: 19, iconType: 'cloudy', note: 'Mild chill' }
    ],
    forecast: [
      { dayOffset: 1, condition: 'Clear & Mild', iconType: 'sunny', highC: 28, lowC: 18, rainChance: 10 },
      { dayOffset: 2, condition: 'Partly Cloudy', iconType: 'partly-cloudy', highC: 27, lowC: 18, rainChance: 15 },
      { dayOffset: 3, condition: 'Sunny Day', iconType: 'sunny', highC: 28, lowC: 17, rainChance: 10 },
      { dayOffset: 4, condition: 'Light Clouds', iconType: 'partly-cloudy', highC: 27, lowC: 18, rainChance: 20 },
      { dayOffset: 5, condition: 'Bright Sun', iconType: 'sunny', highC: 28, lowC: 18, rainChance: 10 }
    ]
  },
  {
    city: 'London',
    country: 'United Kingdom',
    timezone: 'Europe/London',
    tempC: 9,
    feelsLikeC: 6,
    highC: 11,
    lowC: 5,
    condition: 'Light Rain & Breezy',
    theme: 'rainy',
    iconType: 'rainy',
    humidity: 85,
    windKmh: 22,
    rainChance: 80,
    tipIcon: '☂️',
    tipText: 'Rain and cool winds today — carry an umbrella and wear a warm coat.',
    dayparts: [
      { label: 'Morning', time: '8:00 AM', tempC: 7, iconType: 'cloudy', note: 'Damp & cool' },
      { label: 'Afternoon', time: '1:00 PM', tempC: 10, iconType: 'rainy', note: 'Steady rain' },
      { label: 'Evening', time: '6:00 PM', tempC: 8, iconType: 'rainy', note: 'Passing showers' },
      { label: 'Night', time: '10:00 PM', tempC: 6, iconType: 'cloudy', note: 'Cold & cloudy' }
    ],
    forecast: [
      { dayOffset: 1, condition: 'Cloudy Sky', iconType: 'cloudy', highC: 10, lowC: 4, rainChance: 35 },
      { dayOffset: 2, condition: 'Partly Sunny', iconType: 'partly-cloudy', highC: 11, lowC: 5, rainChance: 20 },
      { dayOffset: 3, condition: 'Rain Showers', iconType: 'rainy', highC: 9, lowC: 5, rainChance: 75 },
      { dayOffset: 4, condition: 'Breezy & Cool', iconType: 'cloudy', highC: 8, lowC: 3, rainChance: 30 },
      { dayOffset: 5, condition: 'Clear & Crisp', iconType: 'sunny', highC: 10, lowC: 3, rainChance: 10 }
    ]
  },
  {
    city: 'New York',
    country: 'United States',
    timezone: 'America/New_York',
    tempC: 6,
    feelsLikeC: 2,
    highC: 8,
    lowC: 1,
    condition: 'Cold & Crisp',
    theme: 'cloudy',
    iconType: 'partly-cloudy',
    humidity: 55,
    windKmh: 20,
    rainChance: 15,
    tipIcon: '🧣',
    tipText: 'Chilly breeze makes it feel colder — bundle up with a coat and scarf.',
    dayparts: [
      { label: 'Morning', time: '8:00 AM', tempC: 2, iconType: 'partly-cloudy', note: 'Very chilly' },
      { label: 'Afternoon', time: '1:00 PM', tempC: 8, iconType: 'sunny', note: 'Cool sunshine' },
      { label: 'Evening', time: '6:00 PM', tempC: 5, iconType: 'cloudy', note: 'Brisk wind' },
      { label: 'Night', time: '10:00 PM', tempC: 2, iconType: 'cloudy', note: 'Near freezing' }
    ],
    forecast: [
      { dayOffset: 1, condition: 'Sunny & Cold', iconType: 'sunny', highC: 7, lowC: 0, rainChance: 10 },
      { dayOffset: 2, condition: 'Cloudy Sky', iconType: 'cloudy', highC: 6, lowC: 1, rainChance: 30 },
      { dayOffset: 3, condition: 'Light Snow', iconType: 'snowy', highC: 3, lowC: -2, rainChance: 65 },
      { dayOffset: 4, condition: 'Crisp & Sunny', iconType: 'sunny', highC: 5, lowC: -1, rainChance: 10 },
      { dayOffset: 5, condition: 'Partly Cloudy', iconType: 'partly-cloudy', highC: 8, lowC: 2, rainChance: 20 }
    ]
  },
  {
    city: 'Tokyo',
    country: 'Japan',
    timezone: 'Asia/Tokyo',
    tempC: 13,
    feelsLikeC: 12,
    highC: 15,
    lowC: 6,
    condition: 'Clear & Bright',
    theme: 'sunny',
    iconType: 'sunny',
    humidity: 46,
    windKmh: 12,
    rainChance: 10,
    tipIcon: '🧥',
    tipText: 'Clear blue sky and cool air — a medium jacket is comfortable today.',
    dayparts: [
      { label: 'Morning', time: '8:00 AM', tempC: 8, iconType: 'sunny', note: 'Crisp morning' },
      { label: 'Afternoon', time: '1:00 PM', tempC: 15, iconType: 'sunny', note: 'Bright & mild' },
      { label: 'Evening', time: '6:00 PM', tempC: 11, iconType: 'partly-cloudy', note: 'Cool evening' },
      { label: 'Night', time: '10:00 PM', tempC: 7, iconType: 'cloudy', note: 'Chilly night' }
    ],
    forecast: [
      { dayOffset: 1, condition: 'Sunny Sky', iconType: 'sunny', highC: 16, lowC: 7, rainChance: 10 },
      { dayOffset: 2, condition: 'Partly Cloudy', iconType: 'partly-cloudy', highC: 14, lowC: 6, rainChance: 20 },
      { dayOffset: 3, condition: 'Light Rain', iconType: 'rainy', highC: 12, lowC: 7, rainChance: 70 },
      { dayOffset: 4, condition: 'Clear & Cool', iconType: 'sunny', highC: 14, lowC: 5, rainChance: 10 },
      { dayOffset: 5, condition: 'Sunny Day', iconType: 'sunny', highC: 15, lowC: 6, rainChance: 5 }
    ]
  },
  {
    city: 'Sydney',
    country: 'Australia',
    timezone: 'Australia/Sydney',
    tempC: 25,
    feelsLikeC: 26,
    highC: 27,
    lowC: 19,
    condition: 'Sunny Coastal Breeze',
    theme: 'sunny',
    iconType: 'sunny',
    humidity: 58,
    windKmh: 19,
    rainChance: 15,
    tipIcon: '😎',
    tipText: 'Warm sunshine with a refreshing ocean breeze — great outdoor day.',
    dayparts: [
      { label: 'Morning', time: '8:00 AM', tempC: 21, iconType: 'sunny', note: 'Bright start' },
      { label: 'Afternoon', time: '1:00 PM', tempC: 27, iconType: 'sunny', note: 'Warm & breezy' },
      { label: 'Evening', time: '6:00 PM', tempC: 23, iconType: 'partly-cloudy', note: 'Mild breeze' },
      { label: 'Night', time: '10:00 PM', tempC: 20, iconType: 'partly-cloudy', note: 'Comfortable' }
    ],
    forecast: [
      { dayOffset: 1, condition: 'Warm & Sunny', iconType: 'sunny', highC: 28, lowC: 20, rainChance: 10 },
      { dayOffset: 2, condition: 'Partly Cloudy', iconType: 'partly-cloudy', highC: 25, lowC: 19, rainChance: 25 },
      { dayOffset: 3, condition: 'Passing Rain', iconType: 'rainy', highC: 23, lowC: 18, rainChance: 60 },
      { dayOffset: 4, condition: 'Partly Sunny', iconType: 'partly-cloudy', highC: 25, lowC: 18, rainChance: 20 },
      { dayOffset: 5, condition: 'Clear & Warm', iconType: 'sunny', highC: 27, lowC: 19, rainChance: 10 }
    ]
  },
  {
    city: 'Paris',
    country: 'France',
    timezone: 'Europe/Paris',
    tempC: 8,
    feelsLikeC: 6,
    highC: 10,
    lowC: 4,
    condition: 'Overcast & Cool',
    theme: 'cloudy',
    iconType: 'cloudy',
    humidity: 78,
    windKmh: 15,
    rainChance: 35,
    tipIcon: '🧥',
    tipText: 'Cool and cloudy skies — dress in warm layers if walking outside.',
    dayparts: [
      { label: 'Morning', time: '8:00 AM', tempC: 5, iconType: 'cloudy', note: 'Cool & grey' },
      { label: 'Afternoon', time: '1:00 PM', tempC: 10, iconType: 'cloudy', note: 'Overcast' },
      { label: 'Evening', time: '6:00 PM', tempC: 7, iconType: 'partly-cloudy', note: 'Chilly air' },
      { label: 'Night', time: '10:00 PM', tempC: 5, iconType: 'cloudy', note: 'Cold night' }
    ],
    forecast: [
      { dayOffset: 1, condition: 'Light Rain', iconType: 'rainy', highC: 9, lowC: 4, rainChance: 65 },
      { dayOffset: 2, condition: 'Cloudy Sky', iconType: 'cloudy', highC: 9, lowC: 3, rainChance: 30 },
      { dayOffset: 3, condition: 'Partly Sunny', iconType: 'partly-cloudy', highC: 11, lowC: 4, rainChance: 15 },
      { dayOffset: 4, condition: 'Clear & Crisp', iconType: 'sunny', highC: 11, lowC: 3, rainChance: 10 },
      { dayOffset: 5, condition: 'Cloudy & Cool', iconType: 'cloudy', highC: 9, lowC: 4, rainChance: 35 }
    ]
  },
  {
    city: 'Reykjavik',
    country: 'Iceland',
    timezone: 'Atlantic/Reykjavik',
    tempC: 1,
    feelsLikeC: -4,
    highC: 3,
    lowC: -2,
    condition: 'Snow Showers',
    theme: 'snowy',
    iconType: 'snowy',
    humidity: 82,
    windKmh: 26,
    rainChance: 70,
    tipIcon: '❄️',
    tipText: 'Snowy and freezing wind — wear a heavy winter coat, gloves, and boots.',
    dayparts: [
      { label: 'Morning', time: '8:00 AM', tempC: -1, iconType: 'snowy', note: 'Light snow' },
      { label: 'Afternoon', time: '1:00 PM', tempC: 2, iconType: 'snowy', note: 'Cold & windy' },
      { label: 'Evening', time: '6:00 PM', tempC: 0, iconType: 'cloudy', note: 'Icy breeze' },
      { label: 'Night', time: '10:00 PM', tempC: -2, iconType: 'snowy', note: 'Snow flurries' }
    ],
    forecast: [
      { dayOffset: 1, condition: 'Snow Flurries', iconType: 'snowy', highC: 2, lowC: -3, rainChance: 65 },
      { dayOffset: 2, condition: 'Cold & Clear', iconType: 'sunny', highC: 2, lowC: -4, rainChance: 15 },
      { dayOffset: 3, condition: 'Cloudy & Icy', iconType: 'cloudy', highC: 3, lowC: -2, rainChance: 30 },
      { dayOffset: 4, condition: 'Snow Showers', iconType: 'snowy', highC: 1, lowC: -3, rainChance: 70 },
      { dayOffset: 5, condition: 'Partly Sunny', iconType: 'partly-cloudy', highC: 3, lowC: -2, rainChance: 20 }
    ]
  }
];

// App State
const state = {
  unit: 'C',
  currentCity: mockWeatherData[0],
  suggestionIndex: -1
};

// Cached DOM References
const dom = {
  searchForm: document.getElementById('searchForm'),
  cityInput: document.getElementById('cityInput'),
  clearBtn: document.getElementById('clearBtn'),
  suggestionsList: document.getElementById('suggestionsList'),
  btnCelsius: document.getElementById('btnCelsius'),
  btnFahrenheit: document.getElementById('btnFahrenheit'),
  quickPills: document.getElementById('quickPills'),
  alertBanner: document.getElementById('alertBanner'),
  heroDayTime: document.getElementById('heroDayTime'),
  heroCountry: document.getElementById('heroCountry'),
  heroCity: document.getElementById('heroCity'),
  heroCondition: document.getElementById('heroCondition'),
  heroTipIcon: document.getElementById('heroTipIcon'),
  heroTipText: document.getElementById('heroTipText'),
  heroIcon: document.getElementById('heroIcon'),
  heroTemp: document.getElementById('heroTemp'),
  heroRange: document.getElementById('heroRange'),
  heroFeels: document.getElementById('heroFeels'),
  heroStats: document.getElementById('heroStats'),
  daypartsGrid: document.getElementById('daypartsGrid'),
  forecastGrid: document.getElementById('forecastGrid'),
  allCitiesGrid: document.getElementById('allCitiesGrid')
};

// ==========================================================================
// Helper Functions (Formatting, Dates, & Plain-English Descriptions)
// ==========================================================================
function formatTemp(tempC, withUnit = true) {
  const value = state.unit === 'C' ? Math.round(tempC) : Math.round((tempC * 9) / 5 + 32);
  return withUnit ? `${value}°${state.unit}` : `${value}°`;
}

function getCityDateText(timeZone) {
  try {
    const now = new Date();
    const datePart = new Intl.DateTimeFormat('en-US', {
      timeZone,
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    }).format(now);
    const timePart = new Intl.DateTimeFormat('en-US', {
      timeZone,
      hour: 'numeric',
      minute: '2-digit'
    }).format(now);
    return `${datePart} · ${timePart}`;
  } catch {
    return 'Today';
  }
}

function getForecastDate(dayOffset, timeZone) {
  const target = new Date(Date.now() + dayOffset * 86400000);
  try {
    return {
      weekday: dayOffset === 1
        ? 'Tomorrow'
        : new Intl.DateTimeFormat('en-US', { timeZone, weekday: 'short' }).format(target),
      shortDate: new Intl.DateTimeFormat('en-US', { timeZone, month: 'short', day: 'numeric' }).format(target)
    };
  } catch {
    return { weekday: `Day +${dayOffset}`, shortDate: '' };
  }
}

function describeHumidity(humidity) {
  if (humidity >= 75) return 'Air feels damp';
  if (humidity >= 50) return 'Comfortable air';
  return 'Dry & crisp air';
}

function describeWind(windKmh) {
  if (windKmh >= 25) return 'Strong breeze';
  if (windKmh >= 15) return 'Light breeze';
  return 'Calm wind';
}

function describeRain(rainChance) {
  if (rainChance >= 60) return 'Likely to rain';
  if (rainChance >= 30) return 'Possible showers';
  return 'Low chance of rain';
}

function describeFeelsLike(tempC, feelsLikeC) {
  const diff = feelsLikeC - tempC;
  if (diff >= 2) return 'Feels warmer due to humidity';
  if (diff <= -2) return 'Feels cooler due to wind';
  return 'Matches air temperature';
}

// ==========================================================================
// Clean Animated SVG Weather Icons
// ==========================================================================
function getWeatherSvg(type) {
  switch (type) {
    case 'sunny':
      return `
        <svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true">
          <g class="svg-sun-spin">
            <circle cx="32" cy="32" r="13" fill="#ffd166" />
            <g stroke="#ffd166" stroke-width="3.2" stroke-linecap="round">
              <line x1="32" y1="7" x2="32" y2="13" />
              <line x1="32" y1="51" x2="32" y2="57" />
              <line x1="7" y1="32" x2="13" y2="32" />
              <line x1="51" y1="32" x2="57" y2="32" />
              <line x1="14.3" y1="14.3" x2="18.6" y2="18.6" />
              <line x1="45.4" y1="45.4" x2="49.7" y2="49.7" />
              <line x1="49.7" y1="14.3" x2="45.4" y2="18.6" />
              <line x1="18.6" y1="45.4" x2="14.3" y2="49.7" />
            </g>
          </g>
        </svg>`;
    case 'partly-cloudy':
      return `
        <svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true">
          <circle cx="24" cy="24" r="10.5" fill="#ffd166" />
          <path class="svg-cloud-bob" d="M21 47h24a8.5 8.5 0 0 0 1.4-16.8A11.5 11.5 0 0 0 24 31a8 8 0 0 0-3 16z" fill="#f1f5f9" />
        </svg>`;
    case 'cloudy':
      return `
        <svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true">
          <path class="svg-cloud-bob" d="M18 45h28a9 9 0 0 0 1.5-17.8A12 12 0 0 0 24 26a9.5 9.5 0 0 0-6 19z" fill="#e2e8f0" />
        </svg>`;
    case 'rainy':
      return `
        <svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true">
          <path class="svg-cloud-bob" d="M18 39h28a8.5 8.5 0 0 0 1.3-16.8A11.5 11.5 0 0 0 24 21a9 9 0 0 0-6 18z" fill="#cbd5e1" />
          <g stroke="#38bdf8" stroke-width="3" stroke-linecap="round">
            <line class="svg-rain-drop" x1="23" y1="44" x2="20" y2="53" />
            <line class="svg-rain-drop-2" x1="33" y1="44" x2="30" y2="53" />
            <line class="svg-rain-drop" x1="43" y1="44" x2="40" y2="53" />
          </g>
        </svg>`;
    case 'stormy':
      return `
        <svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true">
          <path class="svg-cloud-bob" d="M17 38h29a8.5 8.5 0 0 0 1.3-16.8A11.5 11.5 0 0 0 24 20a9 9 0 0 0-7 18z" fill="#94a3b8" />
          <polygon points="33,39 25,50 31,50 28,59 40,46 34,46" fill="#fde047" />
        </svg>`;
    case 'snowy':
      return `
        <svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true">
          <path class="svg-cloud-bob" d="M18 39h28a8.5 8.5 0 0 0 1.3-16.8A11.5 11.5 0 0 0 24 21a9 9 0 0 0-6 18z" fill="#e2e8f0" />
          <g fill="#bae6fd">
            <circle class="svg-rain-drop" cx="23" cy="48" r="2.8" />
            <circle class="svg-rain-drop-2" cx="32" cy="51" r="2.8" />
            <circle class="svg-rain-drop" cx="41" cy="48" r="2.8" />
          </g>
        </svg>`;
    default:
      return getWeatherSvg('partly-cloudy');
  }
}

// ==========================================================================
// Dynamic DOM Rendering Functions
// ==========================================================================
function renderQuickPills() {
  dom.quickPills.innerHTML = '';
  mockWeatherData.forEach((item) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'city-pill' + (item.city === state.currentCity.city ? ' active' : '');
    btn.textContent = `${item.city} ${formatTemp(item.tempC, false)}`;
    btn.addEventListener('click', () => loadCity(item.city));
    dom.quickPills.appendChild(btn);
  });
}

function renderHero(cityData) {
  document.body.setAttribute('data-theme', cityData.theme);

  dom.heroDayTime.textContent = getCityDateText(cityData.timezone);
  dom.heroCountry.textContent = cityData.country;
  dom.heroCity.textContent = cityData.city;
  dom.heroCondition.textContent = cityData.condition;
  dom.heroTipIcon.textContent = cityData.tipIcon;
  dom.heroTipText.textContent = cityData.tipText;

  dom.heroIcon.innerHTML = getWeatherSvg(cityData.iconType);
  dom.heroTemp.textContent = formatTemp(cityData.tempC);
  dom.heroRange.textContent = `High ${formatTemp(cityData.highC)} · Low ${formatTemp(cityData.lowC)}`;
  dom.heroFeels.textContent = `Feels like ${formatTemp(cityData.feelsLikeC)}`;

  dom.heroStats.innerHTML = `
    <div class="stat-card">
      <div class="stat-label">Feels Like</div>
      <div class="stat-value">${formatTemp(cityData.feelsLikeC)}</div>
      <div class="stat-meaning">${describeFeelsLike(cityData.tempC, cityData.feelsLikeC)}</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Rain Chance</div>
      <div class="stat-value">${cityData.rainChance}%</div>
      <div class="stat-meaning">${describeRain(cityData.rainChance)}</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Humidity</div>
      <div class="stat-value">${cityData.humidity}%</div>
      <div class="stat-meaning">${describeHumidity(cityData.humidity)}</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Wind Speed</div>
      <div class="stat-value">${cityData.windKmh} km/h</div>
      <div class="stat-meaning">${describeWind(cityData.windKmh)}</div>
    </div>
  `;
}

function renderDayparts(cityData) {
  dom.daypartsGrid.innerHTML = cityData.dayparts
    .map(
      (part) => `
      <article class="glass-card daypart-card">
        <div class="daypart-name">${part.label}</div>
        <div class="daypart-time">${part.time}</div>
        <div class="daypart-icon">${getWeatherSvg(part.iconType)}</div>
        <div class="daypart-temp">${formatTemp(part.tempC)}</div>
        <div class="daypart-desc">${part.note}</div>
      </article>`
    )
    .join('');
}

function renderForecast(cityData) {
  const lows = cityData.forecast.map((f) => f.lowC);
  const highs = cityData.forecast.map((f) => f.highC);
  const minTemp = Math.min(...lows);
  const maxTemp = Math.max(...highs);
  const span = Math.max(1, maxTemp - minTemp);

  dom.forecastGrid.innerHTML = cityData.forecast
    .map((day) => {
      const dateInfo = getForecastDate(day.dayOffset, cityData.timezone);
      const leftPct = ((day.lowC - minTemp) / span) * 100;
      const widthPct = Math.max(20, ((day.highC - day.lowC) / span) * 100);
      return `
        <article class="glass-card forecast-card">
          <div class="forecast-day">${dateInfo.weekday}</div>
          <div class="forecast-date">${dateInfo.shortDate}</div>
          <div class="forecast-icon">${getWeatherSvg(day.iconType)}</div>
          <div class="forecast-cond">${day.condition}</div>
          <div class="forecast-temps">
            <span class="temp-high">${formatTemp(day.highC, false)}</span>
            <span class="temp-low">${formatTemp(day.lowC, false)}</span>
          </div>
          <div class="temp-bar-track" aria-hidden="true">
            <div class="temp-bar-fill" style="left:${leftPct.toFixed(1)}%;width:${Math.min(100 - leftPct, widthPct).toFixed(1)}%"></div>
          </div>
          <div class="forecast-rain">&#128167; ${day.rainChance}% rain</div>
        </article>`;
    })
    .join('');
}

function renderAllCitiesGrid() {
  dom.allCitiesGrid.innerHTML = '';
  mockWeatherData.forEach((item) => {
    const cardBtn = document.createElement('button');
    cardBtn.type = 'button';
    cardBtn.className = 'city-mini-card' + (item.city === state.currentCity.city ? ' active' : '');
    cardBtn.innerHTML = `
      <div>
        <div class="city-mini-name">${item.city}</div>
        <div class="city-mini-cond">${item.condition}</div>
      </div>
      <div class="city-mini-right">
        <div class="city-mini-icon">${getWeatherSvg(item.iconType)}</div>
        <div class="city-mini-temp">${formatTemp(item.tempC, false)}</div>
      </div>
    `;
    cardBtn.addEventListener('click', () => {
      loadCity(item.city);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    dom.allCitiesGrid.appendChild(cardBtn);
  });
}

function renderAll(cityData) {
  state.currentCity = cityData;
  renderQuickPills();
  renderHero(cityData);
  renderDayparts(cityData);
  renderForecast(cityData);
  renderAllCitiesGrid();
}

// ==========================================================================
// City Lookup, Search Input & Friendly Alerts
// ==========================================================================
function findCityInArray(inputText) {
  const query = inputText.trim().toLowerCase();
  if (!query) return null;
  return (
    mockWeatherData.find((c) => c.city.toLowerCase() === query) ||
    mockWeatherData.find((c) => c.city.toLowerCase().startsWith(query)) ||
    mockWeatherData.find((c) => `${c.city}, ${c.country}`.toLowerCase().includes(query))
  );
}

function showNotFoundBanner(message) {
  dom.alertBanner.innerHTML = '';
  const msgSpan = document.createElement('span');
  msgSpan.textContent = message;
  dom.alertBanner.appendChild(msgSpan);
  ['Chennai', 'New Delhi', 'London', 'New York', 'Tokyo'].forEach((cityName) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'alert-try-btn';
    btn.textContent = cityName;
    btn.addEventListener('click', () => loadCity(cityName));
    dom.alertBanner.appendChild(btn);
  });
  dom.alertBanner.hidden = false;
}

function hideAlertBanner() {
  dom.alertBanner.hidden = true;
}

function loadCity(cityName) {
  hideAlertBanner();
  dom.suggestionsList.hidden = true;

  const match = findCityInArray(cityName);
  if (!match) {
    showNotFoundBanner(`We couldn't find "${cityName.trim()}" in our list. Try one of these cities:`);
    return;
  }

  renderAll(match);
}

function updateSuggestions() {
  const query = dom.cityInput.value.trim().toLowerCase();
  dom.clearBtn.hidden = !dom.cityInput.value;

  if (!query) {
    dom.suggestionsList.hidden = true;
    return;
  }

  const matches = mockWeatherData.filter(
    (item) => item.city.toLowerCase().includes(query) || item.country.toLowerCase().includes(query)
  );

  if (!matches.length) {
    dom.suggestionsList.hidden = true;
    return;
  }

  dom.suggestionsList.innerHTML = matches
    .slice(0, 6)
    .map(
      (m) => `
      <li class="suggestion-item" role="option" data-city="${m.city}">
        <span><strong>${m.city}</strong>, ${m.country}</span>
        <span class="suggestion-temp">${formatTemp(m.tempC)}</span>
      </li>`
    )
    .join('');

  dom.suggestionsList.querySelectorAll('.suggestion-item').forEach((li) => {
    li.addEventListener('click', () => {
      dom.cityInput.value = li.dataset.city;
      loadCity(li.dataset.city);
    });
  });

  dom.suggestionsList.hidden = false;
}

function wireEvents() {
  dom.searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = dom.cityInput.value.trim();
    if (!val) {
      showNotFoundBanner('Please enter a city name first, or pick one here:');
      return;
    }
    loadCity(val);
  });

  dom.cityInput.addEventListener('input', () => {
    state.suggestionIndex = -1;
    updateSuggestions();
  });

  dom.cityInput.addEventListener('keydown', (e) => {
    const items = Array.from(dom.suggestionsList.querySelectorAll('.suggestion-item'));
    if (dom.suggestionsList.hidden || !items.length) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      state.suggestionIndex = (state.suggestionIndex + 1) % items.length;
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      state.suggestionIndex = (state.suggestionIndex - 1 + items.length) % items.length;
    } else if (e.key === 'Escape') {
      dom.suggestionsList.hidden = true;
      return;
    } else if (e.key === 'Enter' && state.suggestionIndex >= 0) {
      e.preventDefault();
      const chosen = items[state.suggestionIndex].dataset.city;
      dom.cityInput.value = chosen;
      loadCity(chosen);
      return;
    } else {
      return;
    }

    items.forEach((el, idx) => el.classList.toggle('active', idx === state.suggestionIndex));
  });

  dom.clearBtn.addEventListener('click', () => {
    dom.cityInput.value = '';
    dom.clearBtn.hidden = true;
    dom.suggestionsList.hidden = true;
    dom.cityInput.focus();
  });

  document.addEventListener('click', (e) => {
    if (!dom.searchForm.contains(e.target)) {
      dom.suggestionsList.hidden = true;
    }
  });

  dom.btnCelsius.addEventListener('click', () => {
    if (state.unit === 'C') return;
    state.unit = 'C';
    dom.btnCelsius.classList.add('active');
    dom.btnFahrenheit.classList.remove('active');
    renderAll(state.currentCity);
  });

  dom.btnFahrenheit.addEventListener('click', () => {
    if (state.unit === 'F') return;
    state.unit = 'F';
    dom.btnFahrenheit.classList.add('active');
    dom.btnCelsius.classList.remove('active');
    renderAll(state.currentCity);
  });
}

// Start SkyCast
wireEvents();
renderAll(mockWeatherData[0]);
