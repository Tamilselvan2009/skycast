/* ==========================================================================
   SkyCast — Weather Forecast Viewer
   - Stores mock weather data in a JavaScript array (`mockWeatherData`)
   - Accepts city name input with autocomplete & quick city chips
   - Dynamically renders Today's detailed weather, Yesterday's weather recap &
     comparison, Hourly progression, 5-day CSS cards, and Official Agency Links
   - Optionally syncs real-time + yesterday weather via Open-Meteo official models
   ========================================================================== */

'use strict';

// 1. JavaScript Array Storing Mock Weather Data (Required by Task)
const mockWeatherData = [
  {
    city: 'Chennai',
    region: 'Tamil Nadu',
    country: 'India',
    lat: 13.0827,
    lon: 80.2707,
    timezone: 'Asia/Kolkata',
    today: {
      tempC: 29,
      feelsLikeC: 33,
      highC: 31,
      lowC: 24,
      condition: 'Partly Cloudy & Humid',
      theme: 'partly-cloudy',
      iconType: 'partly-cloudy',
      summary: 'Warm coastal breeze with scattered clouds. Feels noticeably muggy near midday; carry water if stepping out.',
      humidity: 74,
      dewPointC: 24,
      windKmh: 18,
      windDirDeg: 65,
      windDirLabel: 'ENE',
      gustKmh: 26,
      pressureHpa: 1012,
      pressureTrend: 'Steady',
      visibilityKm: 9.5,
      uvIndex: 7,
      cloudCover: 42,
      precipMm: 1.2,
      precipChance: 25,
      sunrise: '06:17',
      sunset: '17:42',
      aqi: 62,
      aqiLabel: 'Moderate',
      pm25: 19.4
    },
    yesterday: {
      avgTempC: 28,
      highC: 30,
      lowC: 24,
      condition: 'Light Passing Showers',
      iconType: 'rainy',
      humidity: 81,
      windKmh: 21,
      precipMm: 6.4,
      pressureHpa: 1010,
      uvMax: 6,
      recapNote: 'Yesterday saw brief coastal showers in the afternoon and higher humidity before skies cleared by late evening.'
    },
    hourly: [
      { time: '06:00', tempC: 25, iconType: 'partly-cloudy', precipChance: 15 },
      { time: '09:00', tempC: 28, iconType: 'sunny', precipChance: 10 },
      { time: '12:00', tempC: 31, iconType: 'partly-cloudy', precipChance: 20 },
      { time: '15:00', tempC: 30, iconType: 'partly-cloudy', precipChance: 25 },
      { time: '18:00', tempC: 28, iconType: 'partly-cloudy', precipChance: 20 },
      { time: '21:00', tempC: 27, iconType: 'cloudy', precipChance: 25 },
      { time: '00:00', tempC: 26, iconType: 'cloudy', precipChance: 30 },
      { time: '03:00', tempC: 25, iconType: 'partly-cloudy', precipChance: 20 }
    ],
    forecast: [
      { dayOffset: 1, condition: 'Warm Sunshine', iconType: 'sunny', highC: 32, lowC: 25, precipChance: 15, windKmh: 16 },
      { dayOffset: 2, condition: 'Scattered Clouds', iconType: 'partly-cloudy', highC: 31, lowC: 24, precipChance: 25, windKmh: 19 },
      { dayOffset: 3, condition: 'Coastal Showers', iconType: 'rainy', highC: 29, lowC: 24, precipChance: 65, windKmh: 24 },
      { dayOffset: 4, condition: 'Thunderstorm Risk', iconType: 'stormy', highC: 28, lowC: 23, precipChance: 75, windKmh: 28 },
      { dayOffset: 5, condition: 'Partly Sunny', iconType: 'partly-cloudy', highC: 30, lowC: 24, precipChance: 20, windKmh: 17 }
    ],
    officialSources: [
      {
        agency: 'IMD — India Meteorological Dept',
        title: 'IMD Mausam Official Chennai Bulletin',
        desc: 'Official regional forecasts, coastal warnings, and Doppler radar from IMD.',
        url: 'https://mausam.imd.gov.in/'
      },
      {
        agency: 'RMC Chennai (IMD)',
        title: 'Regional Meteorological Centre Chennai',
        desc: 'Tamil Nadu & Puducherry district-level weather bulletins and rainfall reports.',
        url: 'https://www.imdchennai.gov.in/'
      },
      {
        agency: 'WMO Global Network',
        title: 'World Weather Information Service — Chennai',
        desc: 'UN World Meteorological Organization verified city observations.',
        url: 'https://worldweather.wmo.int/en/city.html?cityId=528'
      }
    ]
  },
  {
    city: 'New Delhi',
    region: 'Delhi NCR',
    country: 'India',
    lat: 28.6139,
    lon: 77.2090,
    timezone: 'Asia/Kolkata',
    today: {
      tempC: 23,
      feelsLikeC: 22,
      highC: 25,
      lowC: 11,
      condition: 'Clear & Crisp Sunshine',
      theme: 'sunny',
      iconType: 'sunny',
      summary: 'Bright winter-season sunshine with gentle northwest winds. Cool morning and evening; comfortable afternoon.',
      humidity: 44,
      dewPointC: 10,
      windKmh: 11,
      windDirDeg: 305,
      windDirLabel: 'NW',
      gustKmh: 18,
      pressureHpa: 1018,
      pressureTrend: 'Rising',
      visibilityKm: 6.5,
      uvIndex: 5,
      cloudCover: 8,
      precipMm: 0.0,
      precipChance: 0,
      sunrise: '06:58',
      sunset: '17:24',
      aqi: 168,
      aqiLabel: 'Unhealthy',
      pm25: 76.2
    },
    yesterday: {
      avgTempC: 21,
      highC: 24,
      lowC: 10,
      condition: 'Morning Mist & Clear Day',
      iconType: 'misty',
      humidity: 54,
      windKmh: 8,
      precipMm: 0.0,
      pressureHpa: 1016,
      uvMax: 5,
      recapNote: 'Yesterday started with shallow morning haze and lighter winds before clearing into a mild afternoon.'
    },
    hourly: [
      { time: '06:00', tempC: 12, iconType: 'misty', precipChance: 0 },
      { time: '09:00', tempC: 17, iconType: 'sunny', precipChance: 0 },
      { time: '12:00', tempC: 23, iconType: 'sunny', precipChance: 0 },
      { time: '15:00', tempC: 25, iconType: 'sunny', precipChance: 0 },
      { time: '18:00', tempC: 20, iconType: 'sunny', precipChance: 0 },
      { time: '21:00', tempC: 16, iconType: 'partly-cloudy', precipChance: 0 },
      { time: '00:00', tempC: 14, iconType: 'misty', precipChance: 0 },
      { time: '03:00', tempC: 12, iconType: 'misty', precipChance: 0 }
    ],
    forecast: [
      { dayOffset: 1, condition: 'Sunny & Mild', iconType: 'sunny', highC: 25, lowC: 11, precipChance: 5, windKmh: 10 },
      { dayOffset: 2, condition: 'Morning Mist', iconType: 'misty', highC: 24, lowC: 10, precipChance: 5, windKmh: 9 },
      { dayOffset: 3, condition: 'Clear Skies', iconType: 'sunny', highC: 24, lowC: 10, precipChance: 0, windKmh: 12 },
      { dayOffset: 4, condition: 'Partly Cloudy', iconType: 'partly-cloudy', highC: 23, lowC: 11, precipChance: 10, windKmh: 14 },
      { dayOffset: 5, condition: 'Bright & Breezy', iconType: 'sunny', highC: 24, lowC: 10, precipChance: 0, windKmh: 15 }
    ],
    officialSources: [
      {
        agency: 'IMD — India Meteorological Dept',
        title: 'IMD National & Delhi NCR Forecast',
        desc: 'Official 7-day forecast, fog advisories, and Safdarjung station readings.',
        url: 'https://mausam.imd.gov.in/'
      },
      {
        agency: 'SAFAR / CPCB India',
        title: 'National Air Quality Index Portal',
        desc: 'Official real-time PM2.5, PM10, and air quality monitoring across Delhi.',
        url: 'https://airquality.cpcb.gov.in/'
      },
      {
        agency: 'WMO Global Network',
        title: 'World Weather Information Service — New Delhi',
        desc: 'UN WMO verified daily weather observations.',
        url: 'https://worldweather.wmo.int/en/city.html?cityId=224'
      }
    ]
  },
  {
    city: 'Mumbai',
    region: 'Maharashtra',
    country: 'India',
    lat: 19.0760,
    lon: 72.8777,
    timezone: 'Asia/Kolkata',
    today: {
      tempC: 31,
      feelsLikeC: 34,
      highC: 33,
      lowC: 23,
      condition: 'Sunny & Warm Sea Breeze',
      theme: 'sunny',
      iconType: 'sunny',
      summary: 'Bright sunshine along the Arabian Sea coast with a refreshing afternoon sea breeze keeping evenings pleasant.',
      humidity: 62,
      dewPointC: 22,
      windKmh: 15,
      windDirDeg: 290,
      windDirLabel: 'WNW',
      gustKmh: 22,
      pressureHpa: 1013,
      pressureTrend: 'Steady',
      visibilityKm: 10,
      uvIndex: 8,
      cloudCover: 14,
      precipMm: 0.0,
      precipChance: 5,
      sunrise: '06:55',
      sunset: '18:01',
      aqi: 94,
      aqiLabel: 'Moderate',
      pm25: 32.1
    },
    yesterday: {
      avgTempC: 30,
      highC: 32,
      lowC: 23,
      condition: 'Mostly Sunny',
      iconType: 'sunny',
      humidity: 66,
      windKmh: 13,
      precipMm: 0.0,
      pressureHpa: 1012,
      uvMax: 8,
      recapNote: 'Yesterday was dry and sunny throughout the day with light coastal haze in the early morning.'
    },
    hourly: [
      { time: '06:00', tempC: 24, iconType: 'partly-cloudy', precipChance: 0 },
      { time: '09:00', tempC: 28, iconType: 'sunny', precipChance: 0 },
      { time: '12:00', tempC: 32, iconType: 'sunny', precipChance: 5 },
      { time: '15:00', tempC: 33, iconType: 'sunny', precipChance: 5 },
      { time: '18:00', tempC: 29, iconType: 'partly-cloudy', precipChance: 5 },
      { time: '21:00', tempC: 27, iconType: 'partly-cloudy', precipChance: 5 },
      { time: '00:00', tempC: 25, iconType: 'partly-cloudy', precipChance: 5 },
      { time: '03:00', tempC: 24, iconType: 'partly-cloudy', precipChance: 5 }
    ],
    forecast: [
      { dayOffset: 1, condition: 'Clear & Warm', iconType: 'sunny', highC: 33, lowC: 23, precipChance: 5, windKmh: 14 },
      { dayOffset: 2, condition: 'Sunny Skies', iconType: 'sunny', highC: 33, lowC: 22, precipChance: 5, windKmh: 16 },
      { dayOffset: 3, condition: 'Light Clouds', iconType: 'partly-cloudy', highC: 32, lowC: 22, precipChance: 10, windKmh: 15 },
      { dayOffset: 4, condition: 'Sunny & Dry', iconType: 'sunny', highC: 32, lowC: 21, precipChance: 5, windKmh: 14 },
      { dayOffset: 5, condition: 'Warm Breeze', iconType: 'sunny', highC: 33, lowC: 22, precipChance: 5, windKmh: 15 }
    ],
    officialSources: [
      {
        agency: 'IMD — Mumbai Regional Centre',
        title: 'IMD Mumbai Official Weather & Tide Bulletins',
        desc: 'Colaba & Santacruz station official observations and coastal alerts.',
        url: 'https://mausam.imd.gov.in/mumbai/'
      },
      {
        agency: 'IMD Mausam Portal',
        title: 'All-India Official Forecast Map',
        desc: 'National satellite imagery, radar, and warning maps.',
        url: 'https://mausam.imd.gov.in/'
      }
    ]
  },
  {
    city: 'Bengaluru',
    region: 'Karnataka',
    country: 'India',
    lat: 12.9716,
    lon: 77.5946,
    timezone: 'Asia/Kolkata',
    today: {
      tempC: 24,
      feelsLikeC: 24,
      highC: 27,
      lowC: 17,
      condition: 'Pleasant & Partly Cloudy',
      theme: 'partly-cloudy',
      iconType: 'partly-cloudy',
      summary: 'Crisp plateau air with mild sunshine and comfortable humidity. Ideal weather for walking or commuting.',
      humidity: 58,
      dewPointC: 15,
      windKmh: 14,
      windDirDeg: 85,
      windDirLabel: 'E',
      gustKmh: 21,
      pressureHpa: 1015,
      pressureTrend: 'Steady',
      visibilityKm: 10,
      uvIndex: 6,
      cloudCover: 36,
      precipMm: 0.0,
      precipChance: 15,
      sunrise: '06:28',
      sunset: '17:52',
      aqi: 48,
      aqiLabel: 'Good',
      pm25: 13.8
    },
    yesterday: {
      avgTempC: 23,
      highC: 26,
      lowC: 16,
      condition: 'Cool Morning, Mild Clouds',
      iconType: 'cloudy',
      humidity: 64,
      windKmh: 12,
      precipMm: 0.4,
      pressureHpa: 1014,
      uvMax: 5,
      recapNote: 'Yesterday stayed cool and mostly overcast in the morning with light drizzle near dusk.'
    },
    hourly: [
      { time: '06:00', tempC: 17, iconType: 'partly-cloudy', precipChance: 10 },
      { time: '09:00', tempC: 21, iconType: 'partly-cloudy', precipChance: 10 },
      { time: '12:00', tempC: 25, iconType: 'sunny', precipChance: 10 },
      { time: '15:00', tempC: 27, iconType: 'partly-cloudy', precipChance: 15 },
      { time: '18:00', tempC: 23, iconType: 'partly-cloudy', precipChance: 15 },
      { time: '21:00', tempC: 20, iconType: 'cloudy', precipChance: 20 },
      { time: '00:00', tempC: 18, iconType: 'partly-cloudy', precipChance: 10 },
      { time: '03:00', tempC: 17, iconType: 'partly-cloudy', precipChance: 10 }
    ],
    forecast: [
      { dayOffset: 1, condition: 'Pleasant & Sunny', iconType: 'sunny', highC: 27, lowC: 17, precipChance: 10, windKmh: 13 },
      { dayOffset: 2, condition: 'Partly Cloudy', iconType: 'partly-cloudy', highC: 26, lowC: 17, precipChance: 20, windKmh: 15 },
      { dayOffset: 3, condition: 'Evening Drizzle', iconType: 'rainy', highC: 25, lowC: 18, precipChance: 45, windKmh: 17 },
      { dayOffset: 4, condition: 'Mild & Breezy', iconType: 'partly-cloudy', highC: 26, lowC: 17, precipChance: 15, windKmh: 14 },
      { dayOffset: 5, condition: 'Bright Sunshine', iconType: 'sunny', highC: 28, lowC: 17, precipChance: 10, windKmh: 12 }
    ],
    officialSources: [
      {
        agency: 'IMD — Meteorological Centre Bengaluru',
        title: 'MC Bengaluru Official Forecast',
        desc: 'Official city and Karnataka state forecasts and rainfall stations.',
        url: 'https://mausam.imd.gov.in/bengaluru/'
      },
      {
        agency: 'KSNDMC Karnataka',
        title: 'Karnataka State Natural Disaster Monitoring',
        desc: 'High-resolution telemetric rain gauge & weather station network.',
        url: 'https://www.ksndmc.org/'
      }
    ]
  },
  {
    city: 'London',
    region: 'Greater London',
    country: 'United Kingdom',
    lat: 51.5072,
    lon: -0.1276,
    timezone: 'Europe/London',
    today: {
      tempC: 8,
      feelsLikeC: 5,
      highC: 10,
      lowC: 4,
      condition: 'Light Rain & Brisk Wind',
      theme: 'rainy',
      iconType: 'rainy',
      summary: 'Chilly Atlantic rain bands moving east across London. Bring a waterproof jacket and allow extra travel time.',
      humidity: 86,
      dewPointC: 6,
      windKmh: 24,
      windDirDeg: 235,
      windDirLabel: 'SW',
      gustKmh: 38,
      pressureHpa: 1003,
      pressureTrend: 'Falling',
      visibilityKm: 7.0,
      uvIndex: 1,
      cloudCover: 88,
      precipMm: 5.8,
      precipChance: 80,
      sunrise: '07:49',
      sunset: '15:52',
      aqi: 24,
      aqiLabel: 'Good',
      pm25: 6.2
    },
    yesterday: {
      avgTempC: 9,
      highC: 11,
      lowC: 5,
      condition: 'Overcast & Dry',
      iconType: 'cloudy',
      humidity: 79,
      windKmh: 18,
      precipMm: 0.6,
      pressureHpa: 1011,
      uvMax: 1,
      recapNote: 'Yesterday was largely dry under thick gray cloud cover before rain approached overnight.'
    },
    hourly: [
      { time: '06:00', tempC: 6, iconType: 'cloudy', precipChance: 40 },
      { time: '09:00', tempC: 7, iconType: 'rainy', precipChance: 75 },
      { time: '12:00', tempC: 9, iconType: 'rainy', precipChance: 85 },
      { time: '15:00', tempC: 10, iconType: 'rainy', precipChance: 70 },
      { time: '18:00', tempC: 8, iconType: 'cloudy', precipChance: 45 },
      { time: '21:00', tempC: 6, iconType: 'cloudy', precipChance: 30 },
      { time: '00:00', tempC: 5, iconType: 'partly-cloudy', precipChance: 20 },
      { time: '03:00', tempC: 4, iconType: 'misty', precipChance: 15 }
    ],
    forecast: [
      { dayOffset: 1, condition: 'Cloudy Intervals', iconType: 'cloudy', highC: 9, lowC: 4, precipChance: 30, windKmh: 18 },
      { dayOffset: 2, condition: 'Crisp & Sunny', iconType: 'partly-cloudy', highC: 10, lowC: 3, precipChance: 15, windKmh: 14 },
      { dayOffset: 3, condition: 'Morning Fog', iconType: 'misty', highC: 8, lowC: 2, precipChance: 10, windKmh: 10 },
      { dayOffset: 4, condition: 'Passing Showers', iconType: 'rainy', highC: 9, lowC: 5, precipChance: 65, windKmh: 22 },
      { dayOffset: 5, condition: 'Bright & Cool', iconType: 'partly-cloudy', highC: 9, lowC: 4, precipChance: 20, windKmh: 16 }
    ],
    officialSources: [
      {
        agency: 'UK Met Office',
        title: 'Met Office Official London Forecast',
        desc: 'Official UK national weather warnings, rain radar, and hourly forecasts.',
        url: 'https://www.metoffice.gov.uk/weather/forecast/gcpvj0v07'
      },
      {
        agency: 'DEFRA UK-AIR',
        title: 'UK Official Air Quality Monitoring',
        desc: 'Official UK Department for Environment air quality index.',
        url: 'https://uk-air.defra.gov.uk/'
      }
    ]
  },
  {
    city: 'New York',
    region: 'New York',
    country: 'United States',
    lat: 40.7128,
    lon: -74.0060,
    timezone: 'America/New_York',
    today: {
      tempC: 6,
      feelsLikeC: 2,
      highC: 8,
      lowC: 1,
      condition: 'Breezy & Partly Sunny',
      theme: 'partly-cloudy',
      iconType: 'partly-cloudy',
      summary: 'Crisp late-autumn air with brisk northwest gusts making it feel colder than the thermometer reads. Wear a warm coat.',
      humidity: 52,
      dewPointC: -3,
      windKmh: 26,
      windDirDeg: 315,
      windDirLabel: 'NW',
      gustKmh: 40,
      pressureHpa: 1021,
      pressureTrend: 'Rising',
      visibilityKm: 16,
      uvIndex: 2,
      cloudCover: 30,
      precipMm: 0.0,
      precipChance: 10,
      sunrise: '07:05',
      sunset: '16:29',
      aqi: 31,
      aqiLabel: 'Good',
      pm25: 7.4
    },
    yesterday: {
      avgTempC: 9,
      highC: 12,
      lowC: 4,
      condition: 'Breezy Rain Showers',
      iconType: 'rainy',
      humidity: 76,
      windKmh: 22,
      precipMm: 9.2,
      pressureHpa: 1009,
      uvMax: 2,
      recapNote: 'Yesterday brought steady cold rain as a frontal boundary passed through, clearing sharply overnight.'
    },
    hourly: [
      { time: '06:00', tempC: 2, iconType: 'partly-cloudy', precipChance: 10 },
      { time: '09:00', tempC: 4, iconType: 'sunny', precipChance: 5 },
      { time: '12:00', tempC: 7, iconType: 'partly-cloudy', precipChance: 10 },
      { time: '15:00', tempC: 8, iconType: 'partly-cloudy', precipChance: 10 },
      { time: '18:00', tempC: 5, iconType: 'partly-cloudy', precipChance: 5 },
      { time: '21:00', tempC: 3, iconType: 'cloudy', precipChance: 10 },
      { time: '00:00', tempC: 2, iconType: 'cloudy', precipChance: 10 },
      { time: '03:00', tempC: 1, iconType: 'partly-cloudy', precipChance: 5 }
    ],
    forecast: [
      { dayOffset: 1, condition: 'Clear & Chilly', iconType: 'sunny', highC: 7, lowC: 0, precipChance: 5, windKmh: 16 },
      { dayOffset: 2, condition: 'Increasing Clouds', iconType: 'cloudy', highC: 8, lowC: 2, precipChance: 25, windKmh: 14 },
      { dayOffset: 3, condition: 'Wintry Mix / Rain', iconType: 'snowy', highC: 4, lowC: -1, precipChance: 65, windKmh: 25 },
      { dayOffset: 4, condition: 'Cold Sunshine', iconType: 'sunny', highC: 5, lowC: -2, precipChance: 10, windKmh: 19 },
      { dayOffset: 5, condition: 'Mild & Calm', iconType: 'partly-cloudy', highC: 9, lowC: 3, precipChance: 15, windKmh: 12 }
    ],
    officialSources: [
      {
        agency: 'NOAA — National Weather Service',
        title: 'NWS New York / Central Park Official Forecast',
        desc: 'Official US Government weather advisories, Doppler radar, and hourly graphs.',
        url: 'https://forecast.weather.gov/MapClick.php?lat=40.7128&lon=-74.006'
      },
      {
        agency: 'US EPA AirNow',
        title: 'AirNow Official New York AQI',
        desc: 'Official US EPA real-time air quality reports.',
        url: 'https://www.airnow.gov/?city=New%20York&state=NY&country=USA'
      }
    ]
  },
  {
    city: 'Tokyo',
    region: 'Kanto',
    country: 'Japan',
    lat: 35.6762,
    lon: 139.6503,
    timezone: 'Asia/Tokyo',
    today: {
      tempC: 13,
      feelsLikeC: 12,
      highC: 15,
      lowC: 6,
      condition: 'Clear Winter Blue Sky',
      theme: 'sunny',
      iconType: 'sunny',
      summary: 'Crisp dry air and crystal-clear visibility across Tokyo Bay. Pleasant midday sun with a chilly evening drop.',
      humidity: 42,
      dewPointC: 1,
      windKmh: 14,
      windDirDeg: 350,
      windDirLabel: 'N',
      gustKmh: 21,
      pressureHpa: 1022,
      pressureTrend: 'Steady',
      visibilityKm: 20,
      uvIndex: 3,
      cloudCover: 10,
      precipMm: 0.0,
      precipChance: 0,
      sunrise: '06:34',
      sunset: '16:28',
      aqi: 29,
      aqiLabel: 'Good',
      pm25: 8.1
    },
    yesterday: {
      avgTempC: 11,
      highC: 14,
      lowC: 5,
      condition: 'Sunny & Calm',
      iconType: 'sunny',
      humidity: 46,
      windKmh: 11,
      precipMm: 0.0,
      pressureHpa: 1020,
      uvMax: 3,
      recapNote: 'Yesterday was calm and bright from sunrise to sunset with cool nighttime temperatures.'
    },
    hourly: [
      { time: '06:00', tempC: 7, iconType: 'sunny', precipChance: 0 },
      { time: '09:00', tempC: 10, iconType: 'sunny', precipChance: 0 },
      { time: '12:00', tempC: 14, iconType: 'sunny', precipChance: 0 },
      { time: '15:00', tempC: 15, iconType: 'sunny', precipChance: 0 },
      { time: '18:00', tempC: 11, iconType: 'partly-cloudy', precipChance: 5 },
      { time: '21:00', tempC: 9, iconType: 'partly-cloudy', precipChance: 5 },
      { time: '00:00', tempC: 8, iconType: 'sunny', precipChance: 0 },
      { time: '03:00', tempC: 6, iconType: 'sunny', precipChance: 0 }
    ],
    forecast: [
      { dayOffset: 1, condition: 'Clear Skies', iconType: 'sunny', highC: 15, lowC: 6, precipChance: 5, windKmh: 12 },
      { dayOffset: 2, condition: 'Partly Cloudy', iconType: 'partly-cloudy', highC: 14, lowC: 7, precipChance: 20, windKmh: 15 },
      { dayOffset: 3, condition: 'Light Rain', iconType: 'rainy', highC: 12, lowC: 7, precipChance: 70, windKmh: 21 },
      { dayOffset: 4, condition: 'Sunny & Crisp', iconType: 'sunny', highC: 14, lowC: 5, precipChance: 5, windKmh: 17 },
      { dayOffset: 5, condition: 'Clear & Mild', iconType: 'sunny', highC: 16, lowC: 6, precipChance: 5, windKmh: 11 }
    ],
    officialSources: [
      {
        agency: 'JMA — Japan Meteorological Agency',
        title: 'JMA Official Tokyo Weather & Warnings',
        desc: 'Official Japanese government forecasts, seismic/weather alerts, and radar.',
        url: 'https://www.jma.go.jp/bosai/forecast/'
      },
      {
        agency: 'WMO Global Network',
        title: 'World Weather Information Service — Tokyo',
        desc: 'UN WMO verified Tokyo observations.',
        url: 'https://worldweather.wmo.int/en/city.html?cityId=183'
      }
    ]
  },
  {
    city: 'Sydney',
    region: 'New South Wales',
    country: 'Australia',
    lat: -33.8688,
    lon: 151.2093,
    timezone: 'Australia/Sydney',
    today: {
      tempC: 25,
      feelsLikeC: 25,
      highC: 27,
      lowC: 18,
      condition: 'Warm & Coastal Breeze',
      theme: 'sunny',
      iconType: 'sunny',
      summary: 'Early-summer warmth in Sydney with clear harbor views and a gentle northeast ocean breeze.',
      humidity: 57,
      dewPointC: 16,
      windKmh: 20,
      windDirDeg: 45,
      windDirLabel: 'NE',
      gustKmh: 29,
      pressureHpa: 1016,
      pressureTrend: 'Steady',
      visibilityKm: 18,
      uvIndex: 9,
      cloudCover: 18,
      precipMm: 0.0,
      precipChance: 10,
      sunrise: '05:37',
      sunset: '19:53',
      aqi: 22,
      aqiLabel: 'Good',
      pm25: 5.8
    },
    yesterday: {
      avgTempC: 22,
      highC: 24,
      lowC: 17,
      condition: 'Scattered Storms',
      iconType: 'stormy',
      humidity: 74,
      windKmh: 26,
      precipMm: 11.6,
      pressureHpa: 1011,
      uvMax: 7,
      recapNote: 'Yesterday saw a passing afternoon thunderstorm with gusty winds before clearing nicely this morning.'
    },
    hourly: [
      { time: '06:00', tempC: 19, iconType: 'sunny', precipChance: 5 },
      { time: '09:00', tempC: 23, iconType: 'sunny', precipChance: 5 },
      { time: '12:00', tempC: 26, iconType: 'sunny', precipChance: 10 },
      { time: '15:00', tempC: 27, iconType: 'partly-cloudy', precipChance: 10 },
      { time: '18:00', tempC: 24, iconType: 'partly-cloudy', precipChance: 10 },
      { time: '21:00', tempC: 21, iconType: 'partly-cloudy', precipChance: 10 },
      { time: '00:00', tempC: 20, iconType: 'sunny', precipChance: 5 },
      { time: '03:00', tempC: 18, iconType: 'sunny', precipChance: 5 }
    ],
    forecast: [
      { dayOffset: 1, condition: 'Sunny & Warm', iconType: 'sunny', highC: 28, lowC: 19, precipChance: 10, windKmh: 18 },
      { dayOffset: 2, condition: 'Late Thunderstorms', iconType: 'stormy', highC: 29, lowC: 20, precipChance: 70, windKmh: 30 },
      { dayOffset: 3, condition: 'Refreshing & Mild', iconType: 'partly-cloudy', highC: 24, lowC: 17, precipChance: 25, windKmh: 22 },
      { dayOffset: 4, condition: 'Mostly Sunny', iconType: 'sunny', highC: 25, lowC: 18, precipChance: 10, windKmh: 17 },
      { dayOffset: 5, condition: 'Harbor Breeze', iconType: 'sunny', highC: 26, lowC: 18, precipChance: 10, windKmh: 19 }
    ],
    officialSources: [
      {
        agency: 'Australian Bureau of Meteorology (BOM)',
        title: 'BOM Official Sydney Forecast & Radar',
        desc: 'Official Australian Government weather observations, UV, and severe warnings.',
        url: 'http://www.bom.gov.au/nsw/forecasts/sydney.shtml'
      },
      {
        agency: 'WMO Global Network',
        title: 'World Weather Information Service — Sydney',
        desc: 'UN WMO verified daily weather observations.',
        url: 'https://worldweather.wmo.int/en/city.html?cityId=302'
      }
    ]
  },
  {
    city: 'Paris',
    region: 'Île-de-France',
    country: 'France',
    lat: 48.8566,
    lon: 2.3522,
    timezone: 'Europe/Paris',
    today: {
      tempC: 7,
      feelsLikeC: 4,
      highC: 9,
      lowC: 3,
      condition: 'Overcast & Misty',
      theme: 'cloudy',
      iconType: 'cloudy',
      summary: 'Cool gray skies over Paris with light mist along the Seine. Calm winds keep conditions manageable outdoors.',
      humidity: 82,
      dewPointC: 4,
      windKmh: 13,
      windDirDeg: 210,
      windDirLabel: 'SSW',
      gustKmh: 20,
      pressureHpa: 1014,
      pressureTrend: 'Falling',
      visibilityKm: 6.0,
      uvIndex: 1,
      cloudCover: 90,
      precipMm: 0.4,
      precipChance: 30,
      sunrise: '08:27',
      sunset: '16:54',
      aqi: 38,
      aqiLabel: 'Good',
      pm25: 10.5
    },
    yesterday: {
      avgTempC: 8,
      highC: 10,
      lowC: 4,
      condition: 'Partly Cloudy',
      iconType: 'partly-cloudy',
      humidity: 75,
      windKmh: 14,
      precipMm: 0.0,
      pressureHpa: 1018,
      uvMax: 1,
      recapNote: 'Yesterday featured brief sunny breaks around noon before clouds thickened overnight.'
    },
    hourly: [
      { time: '06:00', tempC: 4, iconType: 'misty', precipChance: 20 },
      { time: '09:00', tempC: 5, iconType: 'cloudy', precipChance: 25 },
      { time: '12:00', tempC: 8, iconType: 'cloudy', precipChance: 30 },
      { time: '15:00', tempC: 9, iconType: 'cloudy', precipChance: 30 },
      { time: '18:00', tempC: 7, iconType: 'cloudy', precipChance: 35 },
      { time: '21:00', tempC: 6, iconType: 'rainy', precipChance: 55 },
      { time: '00:00', tempC: 5, iconType: 'rainy', precipChance: 50 },
      { time: '03:00', tempC: 4, iconType: 'cloudy', precipChance: 30 }
    ],
    forecast: [
      { dayOffset: 1, condition: 'Light Rain', iconType: 'rainy', highC: 8, lowC: 4, precipChance: 70, windKmh: 19 },
      { dayOffset: 2, condition: 'Cloudy & Cool', iconType: 'cloudy', highC: 7, lowC: 2, precipChance: 25, windKmh: 15 },
      { dayOffset: 3, condition: 'Partly Sunny', iconType: 'partly-cloudy', highC: 8, lowC: 2, precipChance: 10, windKmh: 12 },
      { dayOffset: 4, condition: 'Morning Mist', iconType: 'misty', highC: 6, lowC: 1, precipChance: 15, windKmh: 9 },
      { dayOffset: 5, condition: 'Bright Intervals', iconType: 'partly-cloudy', highC: 8, lowC: 3, precipChance: 20, windKmh: 13 }
    ],
    officialSources: [
      {
        agency: 'Météo-France',
        title: 'Météo-France Official Paris Vigilance',
        desc: 'Official French meteorological service forecasts, radar, and vigilance alerts.',
        url: 'https://meteofrance.com/previsions-meteo-france/paris/75000'
      },
      {
        agency: 'WMO Global Network',
        title: 'World Weather Information Service — Paris',
        desc: 'UN WMO verified observations.',
        url: 'https://worldweather.wmo.int/en/city.html?cityId=194'
      }
    ]
  },
  {
    city: 'Reykjavik',
    region: 'Capital Region',
    country: 'Iceland',
    lat: 64.1466,
    lon: -21.9426,
    timezone: 'Atlantic/Reykjavik',
    today: {
      tempC: -1,
      feelsLikeC: -7,
      highC: 1,
      lowC: -4,
      condition: 'Light Snow & Arctic Breeze',
      theme: 'snowy',
      iconType: 'snowy',
      summary: 'Sub-zero North Atlantic air with light snow flurries. Dress in thermal layers and watch for icy sidewalks.',
      humidity: 84,
      dewPointC: -3,
      windKmh: 28,
      windDirDeg: 35,
      windDirLabel: 'NE',
      gustKmh: 42,
      pressureHpa: 996,
      pressureTrend: 'Falling',
      visibilityKm: 4.5,
      uvIndex: 0,
      cloudCover: 85,
      precipMm: 3.6,
      precipChance: 75,
      sunrise: '10:51',
      sunset: '15:44',
      aqi: 14,
      aqiLabel: 'Good',
      pm25: 3.1
    },
    yesterday: {
      avgTempC: 1,
      highC: 2,
      lowC: -2,
      condition: 'Cold & Partly Cloudy',
      iconType: 'partly-cloudy',
      humidity: 76,
      windKmh: 22,
      precipMm: 0.8,
      pressureHpa: 1004,
      uvMax: 0,
      recapNote: 'Yesterday was slightly milder with crisp breaks of low winter sunlight before snow arrived this morning.'
    },
    hourly: [
      { time: '06:00', tempC: -2, iconType: 'snowy', precipChance: 70 },
      { time: '09:00', tempC: -2, iconType: 'snowy', precipChance: 80 },
      { time: '12:00', tempC: 0, iconType: 'snowy', precipChance: 75 },
      { time: '15:00', tempC: 1, iconType: 'cloudy', precipChance: 50 },
      { time: '18:00', tempC: -1, iconType: 'snowy', precipChance: 65 },
      { time: '21:00', tempC: -3, iconType: 'partly-cloudy', precipChance: 30 },
      { time: '00:00', tempC: -3, iconType: 'partly-cloudy', precipChance: 20 },
      { time: '03:00', tempC: -4, iconType: 'partly-cloudy', precipChance: 20 }
    ],
    forecast: [
      { dayOffset: 1, condition: 'Snow Showers', iconType: 'snowy', highC: 0, lowC: -5, precipChance: 70, windKmh: 26 },
      { dayOffset: 2, condition: 'Crisp & Clear', iconType: 'sunny', highC: -1, lowC: -6, precipChance: 10, windKmh: 15 },
      { dayOffset: 3, condition: 'Cloudy & Brisk', iconType: 'cloudy', highC: 2, lowC: -3, precipChance: 30, windKmh: 24 },
      { dayOffset: 4, condition: 'Sleet & Wind', iconType: 'rainy', highC: 3, lowC: 0, precipChance: 80, windKmh: 36 },
      { dayOffset: 5, condition: 'Light Snow', iconType: 'snowy', highC: 1, lowC: -4, precipChance: 60, windKmh: 22 }
    ],
    officialSources: [
      {
        agency: 'Icelandic Met Office (Veðurstofa)',
        title: 'Veðurstofa Íslands Official Forecast',
        desc: 'Official Icelandic weather, wind warnings, and aurora cloud-cover forecasts.',
        url: 'https://en.vedur.is/'
      },
      {
        agency: 'WMO Global Network',
        title: 'World Weather Information Service — Reykjavik',
        desc: 'UN WMO verified observations.',
        url: 'https://worldweather.wmo.int/en/city.html?cityId=187'
      }
    ]
  }
];

// Application State
const state = {
  currentCityData: mockWeatherData[0],
  unit: 'C', // 'C' or 'F'
  liveMode: false,
  isFetching: false,
  activeAutocompleteIdx: -1
};

// DOM References
const dom = {
  searchForm: document.getElementById('searchForm'),
  cityInput: document.getElementById('cityInput'),
  clearInputBtn: document.getElementById('clearInputBtn'),
  autocompleteList: document.getElementById('autocompleteList'),
  quickChips: document.getElementById('quickChips'),
  statusBanner: document.getElementById('statusBanner'),
  liveSyncBtn: document.getElementById('liveSyncBtn'),
  liveSyncLabel: document.getElementById('liveSyncLabel'),
  unitC: document.getElementById('unitC'),
  unitF: document.getElementById('unitF'),

  dataSourceBadge: document.getElementById('dataSourceBadge'),
  heroCoords: document.getElementById('heroCoords'),
  heroCityName: document.getElementById('heroCityName'),
  heroDateTime: document.getElementById('heroDateTime'),
  heroSummary: document.getElementById('heroSummary'),
  heroWeatherIcon: document.getElementById('heroWeatherIcon'),
  heroTemp: document.getElementById('heroTemp'),
  heroCondition: document.getElementById('heroCondition'),
  heroHiLo: document.getElementById('heroHiLo'),
  vsYesterdayStrip: document.getElementById('vsYesterdayStrip'),

  yesterdayDateSubtitle: document.getElementById('yesterdayDateSubtitle'),
  yesterdaySummaryCard: document.getElementById('yesterdaySummaryCard'),
  comparisonBarsCard: document.getElementById('comparisonBarsCard'),

  todayObservedBadge: document.getElementById('todayObservedBadge'),
  todayDetailsGrid: document.getElementById('todayDetailsGrid'),

  hourlyChartWrap: document.getElementById('hourlyChartWrap'),
  hourlyCards: document.getElementById('hourlyCards'),
  forecastGrid: document.getElementById('forecastGrid'),
  officialGrid: document.getElementById('officialGrid'),
  canvas: document.getElementById('weatherCanvas')
};

// ==========================================================================
// Helpers: Temperature Conversion, Dates & Plain Explanations
// ==========================================================================
function formatTemp(tempC, includeUnit = true) {
  const val = state.unit === 'F' ? Math.round((tempC * 9) / 5 + 32) : Math.round(tempC);
  return includeUnit ? `${val}°${state.unit}` : `${val}°`;
}

function formatTempDelta(deltaC) {
  const scaled = state.unit === 'F' ? Math.round((deltaC * 9) / 5) : Math.round(deltaC);
  if (scaled === 0) return `0°${state.unit}`;
  return `${scaled > 0 ? '+' : ''}${scaled}°${state.unit}`;
}

function getRelativeDate(offsetDays, timeZone) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  try {
    return {
      weekday: new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone }).format(d),
      fullDate: new Intl.DateTimeFormat('en-US', {
        weekday: 'long',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        timeZone
      }).format(d),
      shortDate: new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone }).format(d)
    };
  } catch {
    return {
      weekday: d.toLocaleDateString('en-US', { weekday: 'short' }),
      fullDate: d.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' }),
      shortDate: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    };
  }
}

function getLocalClock(timeZone) {
  try {
    return new Intl.DateTimeFormat('en-US', {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZone
    }).format(new Date());
  } catch {
    return new Date().toLocaleString();
  }
}

function getUvAdvice(uv) {
  if (uv <= 2) return 'Low — No special sun protection needed';
  if (uv <= 5) return 'Moderate — Sunglasses & light SPF advised';
  if (uv <= 7) return 'High — Use SPF 30+ sunscreen & hat';
  if (uv <= 10) return 'Very High — Avoid midday direct sun';
  return 'Extreme — Full sun protection essential';
}

function getAqiColor(aqi) {
  if (aqi <= 50) return '#34d399';
  if (aqi <= 100) return '#fbbf24';
  if (aqi <= 150) return '#fb923c';
  return '#f87171';
}

function degToCompass(deg) {
  const dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  return dirs[Math.round(deg / 22.5) % 16];
}

function getCityHourMinute(timeZone) {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone
    }).formatToParts(new Date());
    const h = Number(parts.find((p) => p.type === 'hour')?.value ?? 12);
    const m = Number(parts.find((p) => p.type === 'minute')?.value ?? 0);
    return { hour: h % 24, minute: m };
  } catch {
    const now = new Date();
    return { hour: now.getHours(), minute: now.getMinutes() };
  }
}

function computeSolarProgress(sunrise, sunset, timeZone) {
  const parseMin = (hhmm) => {
    const [h, m] = (hhmm || '06:00').split(':').map(Number);
    return h * 60 + m;
  };
  const sr = parseMin(sunrise);
  const ss = parseMin(sunset);
  const { hour, minute } = getCityHourMinute(timeZone);
  const cur = hour * 60 + minute;
  if (ss <= sr) return 0.5;
  return Math.max(0, Math.min(1, (cur - sr) / (ss - sr)));
}

// ==========================================================================
// Animated Inline SVG Weather Icons
// ==========================================================================
function getWeatherSvg(type) {
  switch (type) {
    case 'sunny':
      return `
        <svg viewBox="0 0 64 64" fill="none">
          <defs>
            <radialGradient id="gSun" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#fff3b0"/>
              <stop offset="100%" stop-color="#f77f00"/>
            </radialGradient>
          </defs>
          <g class="svg-sun-spin" stroke="#ffd166" stroke-width="3" stroke-linecap="round">
            <line x1="32" y1="6" x2="32" y2="12"/>
            <line x1="32" y1="52" x2="32" y2="58"/>
            <line x1="6" y1="32" x2="12" y2="32"/>
            <line x1="52" y1="32" x2="58" y2="32"/>
            <line x1="13.6" y1="13.6" x2="17.8" y2="17.8"/>
            <line x1="46.2" y1="46.2" x2="50.4" y2="50.4"/>
            <line x1="50.4" y1="13.6" x2="46.2" y2="17.8"/>
            <line x1="17.8" y1="46.2" x2="13.6" y2="50.4"/>
          </g>
          <circle cx="32" cy="32" r="14" fill="url(#gSun)"/>
        </svg>`;
    case 'partly-cloudy':
      return `
        <svg viewBox="0 0 64 64" fill="none">
          <circle cx="24" cy="24" r="11" fill="#ffd166"/>
          <g class="svg-sun-spin" style="transform-origin:24px 24px" stroke="#ffd166" stroke-width="2.5" stroke-linecap="round">
            <line x1="24" y1="7" x2="24" y2="10"/>
            <line x1="7" y1="24" x2="10" y2="24"/>
            <line x1="12" y1="12" x2="14.5" y2="14.5"/>
            <line x1="36" y1="12" x2="33.5" y2="14.5"/>
          </g>
          <path class="svg-cloud-bob" d="M22 46h23a9 9 0 0 0 1.4-17.9A12 12 0 0 0 23.2 29.8 8 8 0 0 0 22 46z" fill="#f1f5f9"/>
        </svg>`;
    case 'cloudy':
      return `
        <svg viewBox="0 0 64 64" fill="none">
          <path d="M18 40h24a8 8 0 0 0 1-15.9A11 11 0 0 0 21 25.5 7.5 7.5 0 0 0 18 40z" fill="#94a3b8" opacity="0.65"/>
          <path class="svg-cloud-bob" d="M16 48h29a9.5 9.5 0 0 0 1.5-18.9A12.5 12.5 0 0 0 22.3 31 8.5 8.5 0 0 0 16 48z" fill="#e2e8f0"/>
        </svg>`;
    case 'rainy':
      return `
        <svg viewBox="0 0 64 64" fill="none">
          <path class="svg-cloud-bob" d="M16 40h29a9.5 9.5 0 0 0 1.5-18.9A12.5 12.5 0 0 0 22.3 23 8.5 8.5 0 0 0 16 40z" fill="#cbd5e1"/>
          <g stroke="#38bdf8" stroke-width="3" stroke-linecap="round">
            <line class="svg-rain-drop" x1="22" y1="45" x2="19" y2="54"/>
            <line class="svg-rain-drop-2" x1="32" y1="45" x2="29" y2="54"/>
            <line class="svg-rain-drop" x1="42" y1="45" x2="39" y2="54"/>
          </g>
        </svg>`;
    case 'stormy':
      return `
        <svg viewBox="0 0 64 64" fill="none">
          <path class="svg-cloud-bob" d="M15 39h30a9.5 9.5 0 0 0 1.5-18.9A12.5 12.5 0 0 0 22.3 22 8.5 8.5 0 0 0 15 39z" fill="#94a3b8"/>
          <polygon class="svg-bolt" points="34,39 26,50 32,50 29,59 40,46 33,46" fill="#ffd166"/>
          <line class="svg-rain-drop" x1="20" y1="44" x2="17" y2="52" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round"/>
          <line class="svg-rain-drop-2" x1="44" y1="44" x2="41" y2="52" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round"/>
        </svg>`;
    case 'snowy':
      return `
        <svg viewBox="0 0 64 64" fill="none">
          <path class="svg-cloud-bob" d="M16 38h29a9.5 9.5 0 0 0 1.5-18.9A12.5 12.5 0 0 0 22.3 21 8.5 8.5 0 0 0 16 38z" fill="#e2e8f0"/>
          <g fill="#bae6fd">
            <circle class="svg-rain-drop" cx="22" cy="48" r="2.8"/>
            <circle class="svg-rain-drop-2" cx="32" cy="51" r="3"/>
            <circle class="svg-rain-drop" cx="42" cy="47" r="2.8"/>
          </g>
        </svg>`;
    case 'misty':
    default:
      return `
        <svg viewBox="0 0 64 64" fill="none">
          <path class="svg-cloud-bob" d="M18 35h26a8 8 0 0 0 1-15.9A11 11 0 0 0 22.5 21 7 7 0 0 0 18 35z" fill="#cbd5e1"/>
          <g stroke="#e2e8f0" stroke-width="3" stroke-linecap="round" opacity="0.85">
            <line x1="14" y1="42" x2="50" y2="42"/>
            <line x1="18" y1="49" x2="46" y2="49"/>
          </g>
        </svg>`;
  }
}

// ==========================================================================
// Dynamic Atmospheric Particle Canvas Engine
// ==========================================================================
const weatherParticles = {
  particles: [],
  theme: 'sunny',
  rafId: null,
  ctx: null,
  width: 0,
  height: 0,

  init() {
    this.ctx = dom.canvas.getContext('2d');
    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.loop();
  },

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    dom.canvas.width = this.width * dpr;
    dom.canvas.height = this.height * dpr;
    if (this.ctx) {
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    this.populate();
  },

  setTheme(theme) {
    if (this.theme === theme && this.particles.length) return;
    this.theme = theme;
    this.populate();
  },

  populate() {
    const countMap = {
      rainy: 95,
      stormy: 130,
      snowy: 75,
      sunny: 28,
      'partly-cloudy': 22,
      cloudy: 20,
      misty: 35
    };
    const count = countMap[this.theme] || 24;
    this.particles = Array.from({ length: count }, () => this.createParticle(true));
  },

  createParticle(randomY = false) {
    const w = this.width || window.innerWidth;
    const h = this.height || window.innerHeight;
    if (this.theme === 'rainy' || this.theme === 'stormy') {
      return {
        x: Math.random() * (w + 120),
        y: randomY ? Math.random() * h : -20,
        len: 12 + Math.random() * 16,
        speed: 10 + Math.random() * 7,
        wind: -2.4,
        alpha: 0.22 + Math.random() * 0.35
      };
    }
    if (this.theme === 'snowy') {
      return {
        x: Math.random() * w,
        y: randomY ? Math.random() * h : -10,
        r: 1.8 + Math.random() * 3.2,
        speed: 0.9 + Math.random() * 1.4,
        sway: Math.random() * Math.PI * 2,
        alpha: 0.45 + Math.random() * 0.45
      };
    }
    return {
      x: Math.random() * w,
      y: randomY ? Math.random() * h : h + 10,
      r: 1.5 + Math.random() * 3.5,
      speed: 0.2 + Math.random() * 0.45,
      drift: (Math.random() - 0.5) * 0.4,
      alpha: 0.12 + Math.random() * 0.26
    };
  },

  loop() {
    const ctx = this.ctx;
    if (ctx) {
      ctx.clearRect(0, 0, this.width, this.height);
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!reduced) {
        this.draw(ctx);
      }
    }
    this.rafId = requestAnimationFrame(() => this.loop());
  },

  draw(ctx) {
    const w = this.width;
    const h = this.height;

    if (this.theme === 'rainy' || this.theme === 'stormy') {
      ctx.lineWidth = 1.4;
      ctx.lineCap = 'round';
      for (const p of this.particles) {
        ctx.strokeStyle = `rgba(186, 230, 253, ${p.alpha})`;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + p.wind, p.y + p.len);
        ctx.stroke();
        p.x += p.wind;
        p.y += p.speed;
        if (p.y > h + 20 || p.x < -20) {
          Object.assign(p, this.createParticle(false));
        }
      }
      return;
    }

    if (this.theme === 'snowy') {
      for (const p of this.particles) {
        p.sway += 0.025;
        p.x += Math.sin(p.sway) * 0.6;
        p.y += p.speed;
        ctx.fillStyle = `rgba(240, 249, 255, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        if (p.y > h + 10) {
          Object.assign(p, this.createParticle(false));
        }
      }
      return;
    }

    for (const p of this.particles) {
      p.y -= p.speed;
      p.x += p.drift;
      ctx.fillStyle =
        this.theme === 'sunny'
          ? `rgba(255, 235, 165, ${p.alpha})`
          : `rgba(226, 232, 240, ${p.alpha})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      if (p.y < -10) {
        Object.assign(p, this.createParticle(false));
      }
    }
  }
};

// ==========================================================================
// DOM Rendering Functions
// ==========================================================================
function renderQuickChips() {
  dom.quickChips.innerHTML = '';
  mockWeatherData.forEach((item) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'city-chip' + (item.city.toLowerCase() === state.currentCityData.city.toLowerCase() ? ' active' : '');
    btn.textContent = `${item.city} · ${formatTemp(item.today.tempC)}`;
    btn.addEventListener('click', () => selectCity(item.city));
    dom.quickChips.appendChild(btn);
  });
}

function renderHero(data) {
  const { today, yesterday } = data;
  document.body.setAttribute('data-theme', today.theme);
  weatherParticles.setTheme(today.theme);

  dom.dataSourceBadge.textContent = data.isLiveSynced
    ? 'Live Official Model Sync (Open-Meteo)'
    : 'SkyCast Mock Array Dataset';
  dom.dataSourceBadge.classList.toggle('live-active', Boolean(data.isLiveSynced));

  const latLabel = `${Math.abs(data.lat).toFixed(2)}°${data.lat >= 0 ? 'N' : 'S'}`;
  const lonLabel = `${Math.abs(data.lon).toFixed(2)}°${data.lon >= 0 ? 'E' : 'W'}`;
  dom.heroCoords.textContent = `${latLabel}, ${lonLabel}`;

  dom.heroCityName.textContent = `${data.city}, ${data.country}`;
  dom.heroDateTime.textContent = `Local time: ${getLocalClock(data.timezone)} · ${data.region}`;
  dom.heroSummary.textContent = today.summary;

  dom.heroWeatherIcon.innerHTML = getWeatherSvg(today.iconType);
  dom.heroTemp.textContent = formatTemp(today.tempC);
  dom.heroCondition.textContent = today.condition;
  dom.heroHiLo.textContent = `H: ${formatTemp(today.highC)} · L: ${formatTemp(today.lowC)} · Feels like ${formatTemp(today.feelsLikeC)}`;

  // Comparison badges vs Yesterday
  const tempDiff = Math.round(today.tempC - yesterday.avgTempC);
  const humDiff = Math.round(today.humidity - yesterday.humidity);
  const rainDiff = +(today.precipMm - yesterday.precipMm).toFixed(1);

  const tempBadgeClass = tempDiff > 0 ? 'delta-up' : tempDiff < 0 ? 'delta-down' : 'delta-same';
  const tempLabel = tempDiff > 0
    ? `${formatTempDelta(tempDiff)} Warmer`
    : tempDiff < 0
      ? `${formatTempDelta(tempDiff)} Cooler`
      : 'Same Temp';

  const humClass = humDiff > 0 ? 'delta-up' : humDiff < 0 ? 'delta-down' : 'delta-same';
  const humLabel = humDiff === 0 ? 'Same Humidity' : `${humDiff > 0 ? '+' : ''}${humDiff}% Humidity`;

  const rainClass = rainDiff > 0 ? 'delta-down' : rainDiff < 0 ? 'delta-same' : 'delta-same';
  const rainLabel = rainDiff === 0
    ? 'Same Rainfall'
    : `${rainDiff > 0 ? '+' : ''}${rainDiff} mm Rain`;

  dom.vsYesterdayStrip.innerHTML = `
    <div class="delta-pill">
      <span class="delta-badge ${tempBadgeClass}">${tempLabel}</span>
      <div class="delta-text">
        <strong>vs. Yesterday (${formatTemp(yesterday.avgTempC)})</strong>
        <span>${tempDiff > 0 ? 'Slightly warmer today' : tempDiff < 0 ? 'Noticeably cooler today' : 'Matching yesterday’s warmth'}</span>
      </div>
    </div>
    <div class="delta-pill">
      <span class="delta-badge ${humClass}">${humLabel}</span>
      <div class="delta-text">
        <strong>Moisture Shift (${yesterday.humidity}% &rarr; ${today.humidity}%)</strong>
        <span>${today.humidity > 70 ? 'Air feels damp / muggy' : today.humidity < 45 ? 'Air feels crisp & dry' : 'Comfortable air moisture'}</span>
      </div>
    </div>
    <div class="delta-pill">
      <span class="delta-badge ${rainClass}">${rainLabel}</span>
      <div class="delta-text">
        <strong>Precipitation Change</strong>
        <span>Yesterday: ${yesterday.precipMm} mm · Today: ${today.precipMm} mm</span>
      </div>
    </div>
  `;
}

function renderYesterday(data) {
  const { yesterday, today } = data;
  const yDate = getRelativeDate(-1, data.timezone);
  dom.yesterdayDateSubtitle.textContent = `Yesterday (${yDate.fullDate}) observed recap vs. today's conditions`;

  dom.yesterdaySummaryCard.innerHTML = `
    <div class="yesterday-header-row">
      <div>
        <span class="section-pill">Yesterday · ${yDate.shortDate}</span>
      </div>
      <span class="autocomplete-meta">Observed Recap</span>
    </div>
    <div class="yesterday-temp-row">
      <div class="yesterday-icon">${getWeatherSvg(yesterday.iconType)}</div>
      <div>
        <div class="yesterday-avg">${formatTemp(yesterday.avgTempC)} <span style="font-size:0.9rem;color:var(--text-muted);font-weight:500;">avg</span></div>
        <div class="yesterday-cond">${yesterday.condition}</div>
        <div style="font-size:0.82rem;color:var(--text-muted);">High ${formatTemp(yesterday.highC)} · Low ${formatTemp(yesterday.lowC)}</div>
      </div>
    </div>
    <div class="yesterday-stats">
      <div class="mini-stat">
        <div class="mini-stat-label">Humidity</div>
        <div class="mini-stat-val">${yesterday.humidity}%</div>
      </div>
      <div class="mini-stat">
        <div class="mini-stat-label">Wind Speed</div>
        <div class="mini-stat-val">${yesterday.windKmh} km/h</div>
      </div>
      <div class="mini-stat">
        <div class="mini-stat-label">Total Rainfall</div>
        <div class="mini-stat-val">${yesterday.precipMm} mm</div>
      </div>
      <div class="mini-stat">
        <div class="mini-stat-label">Pressure</div>
        <div class="mini-stat-val">${yesterday.pressureHpa} hPa</div>
      </div>
    </div>
    <p class="yesterday-note">${yesterday.recapNote}</p>
  `;

  // Normalize bar widths cleanly across sensible meteorological bounds
  const tempPct = (c) => Math.max(8, Math.min(100, ((c + 15) / 60) * 100));
  const windPct = (w) => Math.max(8, Math.min(100, (w / 60) * 100));
  const rainMax = Math.max(10, yesterday.precipMm, today.precipMm);

  dom.comparisonBarsCard.innerHTML = `
    <h4 class="comp-title">Yesterday vs. Today Side-by-Side</h4>
    <div class="comp-list">
      <div>
        <div class="comp-item-head">
          <span>Daytime High Temperature</span>
          <span class="comp-values">${formatTemp(yesterday.highC)} vs ${formatTemp(today.highC)}</span>
        </div>
        <div class="comp-bars">
          <div class="comp-bar-row"><span>Yesterday</span><div class="comp-track"><div class="comp-fill yesterday" style="width:${tempPct(yesterday.highC)}%"></div></div></div>
          <div class="comp-bar-row"><span>Today</span><div class="comp-track"><div class="comp-fill today" style="width:${tempPct(today.highC)}%"></div></div></div>
        </div>
      </div>

      <div>
        <div class="comp-item-head">
          <span>Relative Humidity</span>
          <span class="comp-values">${yesterday.humidity}% vs ${today.humidity}%</span>
        </div>
        <div class="comp-bars">
          <div class="comp-bar-row"><span>Yesterday</span><div class="comp-track"><div class="comp-fill yesterday" style="width:${yesterday.humidity}%"></div></div></div>
          <div class="comp-bar-row"><span>Today</span><div class="comp-track"><div class="comp-fill today" style="width:${today.humidity}%"></div></div></div>
        </div>
      </div>

      <div>
        <div class="comp-item-head">
          <span>Wind Speed</span>
          <span class="comp-values">${yesterday.windKmh} km/h vs ${today.windKmh} km/h</span>
        </div>
        <div class="comp-bars">
          <div class="comp-bar-row"><span>Yesterday</span><div class="comp-track"><div class="comp-fill yesterday" style="width:${windPct(yesterday.windKmh)}%"></div></div></div>
          <div class="comp-bar-row"><span>Today</span><div class="comp-track"><div class="comp-fill today" style="width:${windPct(today.windKmh)}%"></div></div></div>
        </div>
      </div>

      <div>
        <div class="comp-item-head">
          <span>Rainfall Accumulation</span>
          <span class="comp-values">${yesterday.precipMm} mm vs ${today.precipMm} mm</span>
        </div>
        <div class="comp-bars">
          <div class="comp-bar-row"><span>Yesterday</span><div class="comp-track"><div class="comp-fill yesterday" style="width:${Math.max(4, (yesterday.precipMm / rainMax) * 100)}%"></div></div></div>
          <div class="comp-bar-row"><span>Today</span><div class="comp-track"><div class="comp-fill today" style="width:${Math.max(4, (today.precipMm / rainMax) * 100)}%"></div></div></div>
        </div>
      </div>
    </div>
  `;
}

function renderTodayDetails(data) {
  const t = data.today;
  const todayDate = getRelativeDate(0, data.timezone);
  dom.todayObservedBadge.textContent = `Today · ${todayDate.shortDate}`;

  const uvLeft = Math.min(96, Math.max(4, (t.uvIndex / 11) * 100));
  const pressurePct = Math.min(100, Math.max(8, ((t.pressureHpa - 980) / 60) * 100));
  const visPct = Math.min(100, Math.max(10, (t.visibilityKm / 20) * 100));
  const solarRatio = computeSolarProgress(t.sunrise, t.sunset, data.timezone);
  const angle = Math.PI * (1 - solarRatio);
  const sunX = 110 + 82 * Math.cos(angle);
  const sunY = 48 - 38 * Math.sin(angle);

  dom.todayDetailsGrid.innerHTML = `
    <article class="weather-card glass-panel detail-card">
      <div class="detail-top">
        <span class="detail-label">Humidity &amp; Dew Point</span>
        <span class="detail-icon-badge">&#128167;</span>
      </div>
      <div>
        <div class="detail-value">${t.humidity}%</div>
        <div class="detail-sub">Dew point at ${formatTemp(t.dewPointC)} · ${t.humidity > 70 ? 'Humid feel' : t.humidity < 45 ? 'Dry air' : 'Comfortable'}</div>
        <div class="meter-track"><div class="meter-fill" style="width:${t.humidity}%"></div></div>
      </div>
    </article>

    <article class="weather-card glass-panel detail-card">
      <div class="detail-top">
        <span class="detail-label">Wind &amp; Gusts</span>
        <span class="detail-icon-badge">&#127788;&#65039;</span>
      </div>
      <div class="wind-visual">
        <div class="compass-ring" title="Wind blowing from ${t.windDirLabel} (${t.windDirDeg}°)">
          <div class="compass-needle" style="transform: rotate(${t.windDirDeg}deg)"></div>
        </div>
        <div>
          <div class="detail-value" style="margin:0;">${t.windKmh} <span style="font-size:0.95rem;font-weight:500;">km/h</span></div>
          <div class="detail-sub">From ${t.windDirLabel} · Gusts up to ${t.gustKmh} km/h</div>
        </div>
      </div>
    </article>

    <article class="weather-card glass-panel detail-card">
      <div class="detail-top">
        <span class="detail-label">UV Index</span>
        <span class="detail-icon-badge">&#9728;&#65039;</span>
      </div>
      <div>
        <div class="detail-value">${t.uvIndex} <span style="font-size:0.95rem;font-weight:600;color:var(--accent);">${t.uvIndex >= 8 ? 'Very High' : t.uvIndex >= 6 ? 'High' : t.uvIndex >= 3 ? 'Moderate' : 'Low'}</span></div>
        <div class="detail-sub">${getUvAdvice(t.uvIndex)}</div>
        <div class="uv-spectrum"><div class="uv-marker" style="left:${uvLeft}%"></div></div>
      </div>
    </article>

    <article class="weather-card glass-panel detail-card">
      <div class="detail-top">
        <span class="detail-label">Barometric Pressure</span>
        <span class="detail-icon-badge">&#129517;</span>
      </div>
      <div>
        <div class="detail-value">${t.pressureHpa} <span style="font-size:0.95rem;font-weight:500;">hPa</span></div>
        <div class="detail-sub">Trend: <strong>${t.pressureTrend}</strong> · Sea-level standard 1013 hPa</div>
        <div class="meter-track"><div class="meter-fill" style="width:${pressurePct}%"></div></div>
      </div>
    </article>

    <article class="weather-card glass-panel detail-card">
      <div class="detail-top">
        <span class="detail-label">Precipitation &amp; Rain</span>
        <span class="detail-icon-badge">&#127783;&#65039;</span>
      </div>
      <div>
        <div class="detail-value">${t.precipChance}% <span style="font-size:0.95rem;font-weight:500;">chance</span></div>
        <div class="detail-sub">Today's accumulation: ${t.precipMm} mm</div>
        <div class="meter-track"><div class="meter-fill" style="width:${Math.max(4, t.precipChance)}%"></div></div>
      </div>
    </article>

    <article class="weather-card glass-panel detail-card">
      <div class="detail-top">
        <span class="detail-label">Visibility &amp; Cloud Cover</span>
        <span class="detail-icon-badge">&#128065;&#65039;</span>
      </div>
      <div>
        <div class="detail-value">${t.visibilityKm} <span style="font-size:0.95rem;font-weight:500;">km</span></div>
        <div class="detail-sub">Cloud cover: ${t.cloudCover}% · ${t.visibilityKm >= 10 ? 'Clear view' : 'Reduced visibility'}</div>
        <div class="meter-track"><div class="meter-fill" style="width:${visPct}%"></div></div>
      </div>
    </article>

    <article class="weather-card glass-panel detail-card">
      <div class="detail-top">
        <span class="detail-label">Sunrise &amp; Sunset</span>
        <span class="detail-icon-badge">&#127749;</span>
      </div>
      <div class="solar-arc-wrap">
        <svg viewBox="0 0 220 58" class="solar-arc-svg" aria-hidden="true">
          <path d="M 28 48 A 82 38 0 0 1 192 48" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="2.5" stroke-dasharray="4 4"/>
          <circle cx="${sunX.toFixed(1)}" cy="${sunY.toFixed(1)}" r="6" fill="#ffd166"/>
          <line x1="16" y1="48" x2="204" y2="48" stroke="rgba(255,255,255,0.18)" stroke-width="1"/>
        </svg>
        <div class="detail-sub" style="display:flex;justify-content:space-between;font-weight:600;">
          <span>Sunrise ${t.sunrise}</span>
          <span>Sunset ${t.sunset}</span>
        </div>
      </div>
    </article>

    <article class="weather-card glass-panel detail-card">
      <div class="detail-top">
        <span class="detail-label">Air Quality (AQI)</span>
        <span class="detail-icon-badge">&#127811;</span>
      </div>
      <div>
        <div class="detail-value" style="color:${getAqiColor(t.aqi)}">${t.aqi} <span style="font-size:0.95rem;font-weight:600;">${t.aqiLabel}</span></div>
        <div class="detail-sub">PM2.5: ${t.pm25} &micro;g/m&sup3; · ${t.aqi <= 50 ? 'Clean outdoor air' : t.aqi <= 100 ? 'Acceptable for most' : 'Sensitive groups take care'}</div>
        <div class="meter-track"><div class="meter-fill" style="width:${Math.min(100, (t.aqi / 250) * 100)}%;background:${getAqiColor(t.aqi)}"></div></div>
      </div>
    </article>
  `;
}

function renderHourly(data) {
  const hours = data.hourly;
  const temps = hours.map((h) => h.tempC);
  const minT = Math.min(...temps);
  const maxT = Math.max(...temps);
  const span = Math.max(2, maxT - minT);

  // Build smooth SVG sparkline across 8 points
  const width = 800;
  const height = 86;
  const padX = 48;
  const padY = 22;
  const stepX = (width - padX * 2) / (hours.length - 1);

  const pts = hours.map((h, i) => {
    const x = padX + i * stepX;
    const y = height - padY - ((h.tempC - minT) / span) * (height - padY * 2);
    return { x, y, temp: formatTemp(h.tempC, false) };
  });

  const lineD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  const areaD = `${lineD} L ${pts[pts.length - 1].x.toFixed(1)} ${height} L ${pts[0].x.toFixed(1)} ${height} Z`;

  dom.hourlyChartWrap.innerHTML = `
    <svg viewBox="0 0 ${width} ${height}" class="hourly-spark-svg" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffd166" stop-opacity="0.38"/>
          <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.0"/>
        </linearGradient>
      </defs>
      <path d="${areaD}" fill="url(#sparkFill)"/>
      <path d="${lineD}" fill="none" stroke="#ffd166" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      ${pts.map((p) => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.5" fill="#ffffff" stroke="#0b162c" stroke-width="2"/>`).join('')}
    </svg>
  `;

  const { hour: localHour } = getCityHourMinute(data.timezone);
  let activeHourIdx = 0;
  let smallestDiff = 99;
  hours.forEach((h, i) => {
    const slotHour = parseInt(h.time.slice(0, 2), 10);
    const diff = Math.abs(slotHour - localHour);
    if (diff < smallestDiff) {
      smallestDiff = diff;
      activeHourIdx = i;
    }
  });

  dom.hourlyCards.innerHTML = hours
    .map(
      (h, idx) => `
      <div class="hour-item ${idx === activeHourIdx ? 'is-now' : ''}">
        <div class="hour-time">${h.time}${idx === activeHourIdx ? ' · Now' : ''}</div>
        <div class="hour-icon">${getWeatherSvg(h.iconType)}</div>
        <div class="hour-temp">${formatTemp(h.tempC)}</div>
        <div class="hour-rain">&#128167; ${h.precipChance}%</div>
      </div>`
    )
    .join('');
}

function renderForecast(data) {
  const allLows = data.forecast.map((f) => f.lowC);
  const allHighs = data.forecast.map((f) => f.highC);
  const minAll = Math.min(...allLows);
  const maxAll = Math.max(...allHighs);
  const totalSpan = Math.max(1, maxAll - minAll);

  dom.forecastGrid.innerHTML = data.forecast
    .map((f) => {
      const rel = getRelativeDate(f.dayOffset, data.timezone);
      const leftPct = ((f.lowC - minAll) / totalSpan) * 100;
      const widthPct = Math.max(18, ((f.highC - f.lowC) / totalSpan) * 100);
      return `
        <article class="weather-card glass-panel forecast-card">
          <div class="forecast-day">${f.dayOffset === 1 ? 'Tomorrow' : rel.weekday}</div>
          <div class="forecast-date">${rel.shortDate}</div>
          <div class="forecast-icon">${getWeatherSvg(f.iconType)}</div>
          <div class="forecast-cond">${f.condition}</div>
          <div class="forecast-range">
            <span style="color:var(--text-muted);">${formatTemp(f.lowC, false)}</span>
            <div class="range-bar">
              <div class="range-fill" style="left:${leftPct.toFixed(1)}%;width:${Math.min(100 - leftPct, widthPct).toFixed(1)}%"></div>
            </div>
            <span>${formatTemp(f.highC, false)}</span>
          </div>
          <div class="forecast-meta">
            <span>&#128167; ${f.precipChance}%</span>
            <span>&#127788; ${f.windKmh} km/h</span>
          </div>
        </article>`;
    })
    .join('');
}

function renderOfficialSources(data) {
  const sources = [
    ...(data.officialSources || []),
    {
      agency: 'Open-Meteo Official Weather Models',
      title: `Open-Meteo Model Feed (${data.city})`,
      desc: 'Aggregates official national weather services (NOAA GFS, DWD ICON, ECMWF, JMA, Météo-France).',
      url: `https://open-meteo.com/en/docs#latitude=${data.lat}&longitude=${data.lon}`
    }
  ];

  dom.officialGrid.innerHTML = sources
    .map(
      (s) => `
      <article class="weather-card glass-panel official-card">
        <div>
          <span class="official-agency-tag">${s.agency}</span>
          <h4 class="official-name">${s.title}</h4>
          <p class="official-desc">${s.desc}</p>
        </div>
        <a href="${s.url}" target="_blank" rel="noopener noreferrer" class="official-link-btn">
          <span>Open Official Source</span>
          <span aria-hidden="true">&nearr;</span>
        </a>
      </article>`
    )
    .join('');
}

function renderDashboard(data) {
  state.currentCityData = data;
  renderQuickChips();
  renderHero(data);
  renderYesterday(data);
  renderTodayDetails(data);
  renderHourly(data);
  renderForecast(data);
  renderOfficialSources(data);
}

// ==========================================================================
// Status Banner & Search / Autocomplete Handling
// ==========================================================================
function showStatusBanner(message, isError = false) {
  dom.statusBanner.textContent = message;
  dom.statusBanner.classList.toggle('error', isError);
  dom.statusBanner.hidden = false;
}

function hideStatusBanner() {
  dom.statusBanner.hidden = true;
}

function findInMockArray(query) {
  const q = query.trim().toLowerCase();
  if (!q) return null;
  return (
    mockWeatherData.find((c) => c.city.toLowerCase() === q) ||
    mockWeatherData.find((c) => c.city.toLowerCase().startsWith(q)) ||
    mockWeatherData.find((c) => `${c.city}, ${c.country}`.toLowerCase().includes(q))
  );
}

async function selectCity(cityName) {
  hideStatusBanner();
  dom.autocompleteList.hidden = true;
  const match = findInMockArray(cityName);

  if (match && !state.liveMode) {
    renderDashboard(match);
    return;
  }

  // If Live Sync is enabled OR city is outside the mock array, try official Open-Meteo sync
  if (state.liveMode || !match) {
    const synced = await fetchOfficialLiveWeather(cityName, match);
    if (synced) {
      renderDashboard(synced);
      return;
    }
    if (match) {
      renderDashboard(match);
      showStatusBanner(`Offline or live feed unavailable — showing SkyCast mock array data for ${match.city}.`);
      return;
    }
    showStatusBanner(
      `City "${cityName}" was not found in the local mock array and live lookup could not connect. Try one of the Quick Picks above (e.g., Chennai, London, Tokyo).`,
      true
    );
  }
}

// ==========================================================================
// Optional Live Official Sync via Open-Meteo (No API Key Required)
// ==========================================================================
function mapWmoCode(code) {
  if (code === 0) return { label: 'Clear Sky', icon: 'sunny', theme: 'sunny' };
  if (code === 1 || code === 2) return { label: 'Partly Cloudy', icon: 'partly-cloudy', theme: 'partly-cloudy' };
  if (code === 3) return { label: 'Overcast', icon: 'cloudy', theme: 'cloudy' };
  if (code === 45 || code === 48) return { label: 'Fog & Mist', icon: 'misty', theme: 'misty' };
  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return { label: 'Rain Showers', icon: 'rainy', theme: 'rainy' };
  if ([71, 73, 75, 77, 85, 86].includes(code)) return { label: 'Snowfall', icon: 'snowy', theme: 'snowy' };
  if ([95, 96, 99].includes(code)) return { label: 'Thunderstorm', icon: 'stormy', theme: 'stormy' };
  return { label: 'Partly Cloudy', icon: 'partly-cloudy', theme: 'partly-cloudy' };
}

function getOfficialSourcesForCountry(countryName, lat, lon, cityName) {
  const c = (countryName || '').toLowerCase();
  const sources = [];
  if (c.includes('india')) {
    sources.push({
      agency: 'IMD — India Meteorological Dept',
      title: `IMD Mausam Official Forecast (${cityName})`,
      desc: 'Official Indian Government city forecasts, radar, and weather warnings.',
      url: 'https://mausam.imd.gov.in/'
    });
  } else if (c.includes('united states')) {
    sources.push({
      agency: 'NOAA — National Weather Service',
      title: `NWS Official Point Forecast (${cityName})`,
      desc: 'Official US Government point forecast by exact latitude/longitude.',
      url: `https://forecast.weather.gov/MapClick.php?lat=${lat}&lon=${lon}`
    });
  } else if (c.includes('united kingdom')) {
    sources.push({
      agency: 'UK Met Office',
      title: 'Met Office Official UK Weather',
      desc: 'Official UK national weather warnings, radar, and forecasts.',
      url: 'https://www.metoffice.gov.uk/'
    });
  } else if (c.includes('japan')) {
    sources.push({
      agency: 'JMA — Japan Meteorological Agency',
      title: 'JMA Official Weather Forecast',
      desc: 'Official Japanese government forecasts and advisories.',
      url: 'https://www.jma.go.jp/bosai/forecast/'
    });
  } else if (c.includes('australia')) {
    sources.push({
      agency: 'Australian Bureau of Meteorology',
      title: 'BOM Official Australian Forecast',
      desc: 'Official Australian Government weather observations and warnings.',
      url: 'http://www.bom.gov.au/'
    });
  } else if (c.includes('france')) {
    sources.push({
      agency: 'Météo-France',
      title: 'Météo-France Official Forecast',
      desc: 'Official French meteorological service forecasts and vigilance map.',
      url: 'https://meteofrance.com/'
    });
  }

  sources.push({
    agency: 'WMO World Weather',
    title: 'World Meteorological Organization Portal',
    desc: 'UN WMO directory of official national meteorological agency reports worldwide.',
    url: 'https://worldweather.wmo.int/en/home.html'
  });
  return sources;
}

async function fetchOfficialLiveWeather(cityName, baseMockRecord) {
  if (state.isFetching) return null;
  state.isFetching = true;
  dom.liveSyncLabel.textContent = 'Syncing...';

  try {
    let lat = baseMockRecord?.lat;
    let lon = baseMockRecord?.lon;
    let resolvedName = baseMockRecord?.city || cityName.trim();
    let region = baseMockRecord?.region || '';
    let country = baseMockRecord?.country || '';
    let timezone = baseMockRecord?.timezone || 'auto';

    if (lat == null || lon == null) {
      const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName.trim())}&count=1&language=en&format=json`;
      const geoRes = await fetch(geoUrl);
      if (!geoRes.ok) throw new Error('Geocoding failed');
      const geoJson = await geoRes.json();
      if (!geoJson.results || !geoJson.results.length) return null;
      const g = geoJson.results[0];
      lat = g.latitude;
      lon = g.longitude;
      resolvedName = g.name;
      region = g.admin1 || g.country;
      country = g.country;
      timezone = g.timezone || 'auto';
    }

    const forecastUrl =
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
      `&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,cloud_cover,surface_pressure,wind_speed_10m,wind_direction_10m,wind_gusts_10m` +
      `&hourly=temperature_2m,precipitation_probability,weather_code` +
      `&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max` +
      `&past_days=1&forecast_days=6&timezone=${encodeURIComponent(timezone)}`;

    const aqiUrl =
      `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=us_aqi,pm2_5`;

    const [wxRes, aqiRes] = await Promise.all([fetch(forecastUrl), fetch(aqiUrl).catch(() => null)]);
    if (!wxRes.ok) throw new Error('Forecast fetch failed');
    const wx = await wxRes.json();
    const aqiJson = aqiRes && aqiRes.ok ? await aqiRes.json() : null;

    // Index 0 in daily with past_days=1 is YESTERDAY, index 1 is TODAY, indices 2..6 are next 5 days
    const cur = wx.current;
    const d = wx.daily;
    const todayMeta = mapWmoCode(cur.weather_code);
    const yestMeta = mapWmoCode(d.weather_code[0]);

    const yestAvg = Math.round((d.temperature_2m_max[0] + d.temperature_2m_min[0]) / 2);
    const aqiVal = Math.round(aqiJson?.current?.us_aqi ?? baseMockRecord?.today?.aqi ?? 42);
    const pm25Val = +(aqiJson?.current?.pm2_5 ?? baseMockRecord?.today?.pm25 ?? 12.0).toFixed(1);

    // Pick 8 hourly slots for Today (indices 24..47 when past_days=1 -> step by 3 hours)
    const todayHourly = [];
    for (let i = 24; i < 48 && i < wx.hourly.time.length; i += 3) {
      const hMeta = mapWmoCode(wx.hourly.weather_code[i]);
      todayHourly.push({
        time: wx.hourly.time[i].slice(11, 16),
        tempC: Math.round(wx.hourly.temperature_2m[i]),
        iconType: hMeta.icon,
        precipChance: wx.hourly.precipitation_probability[i] ?? 0
      });
    }

    const fiveDay = [];
    for (let i = 2; i <= 6 && i < d.time.length; i++) {
      const fMeta = mapWmoCode(d.weather_code[i]);
      fiveDay.push({
        dayOffset: i - 1,
        condition: fMeta.label,
        iconType: fMeta.icon,
        highC: Math.round(d.temperature_2m_max[i]),
        lowC: Math.round(d.temperature_2m_min[i]),
        precipChance: d.precipitation_probability_max[i] ?? 10,
        windKmh: Math.round(d.wind_speed_10m_max[i] ?? 12)
      });
    }

    const officialFallbackLinks = baseMockRecord?.officialSources || getOfficialSourcesForCountry(country, lat, lon, resolvedName);

    const liveObj = {
      city: resolvedName,
      region,
      country,
      lat,
      lon,
      timezone: wx.timezone || timezone,
      isLiveSynced: true,
      today: {
        tempC: Math.round(cur.temperature_2m),
        feelsLikeC: Math.round(cur.apparent_temperature),
        highC: Math.round(d.temperature_2m_max[1]),
        lowC: Math.round(d.temperature_2m_min[1]),
        condition: todayMeta.label,
        theme: todayMeta.theme,
        iconType: todayMeta.icon,
        summary: `Live reading synced from Open-Meteo official national weather models for ${resolvedName}. Currently ${todayMeta.label.toLowerCase()} with winds at ${Math.round(cur.wind_speed_10m)} km/h.`,
        humidity: Math.round(cur.relative_humidity_2m),
        dewPointC: Math.round(cur.temperature_2m - (100 - cur.relative_humidity_2m) / 5),
        windKmh: Math.round(cur.wind_speed_10m),
        windDirDeg: Math.round(cur.wind_direction_10m),
        windDirLabel: degToCompass(cur.wind_direction_10m),
        gustKmh: Math.round(cur.wind_gusts_10m ?? cur.wind_speed_10m + 8),
        pressureHpa: Math.round(cur.surface_pressure),
        pressureTrend: cur.surface_pressure >= 1015 ? 'Steady / High' : 'Low / Active',
        visibilityKm: 10,
        uvIndex: Math.round(d.uv_index_max[1] ?? 4),
        cloudCover: Math.round(cur.cloud_cover),
        precipMm: +(d.precipitation_sum[1] ?? cur.precipitation ?? 0).toFixed(1),
        precipChance: d.precipitation_probability_max[1] ?? 15,
        sunrise: (d.sunrise[1] || '06:30').slice(11, 16),
        sunset: (d.sunset[1] || '18:00').slice(11, 16),
        aqi: aqiVal,
        aqiLabel: aqiVal <= 50 ? 'Good' : aqiVal <= 100 ? 'Moderate' : 'Unhealthy',
        pm25: pm25Val
      },
      yesterday: {
        avgTempC: yestAvg,
        highC: Math.round(d.temperature_2m_max[0]),
        lowC: Math.round(d.temperature_2m_min[0]),
        condition: yestMeta.label,
        iconType: yestMeta.icon,
        humidity: baseMockRecord?.yesterday?.humidity ?? Math.max(30, Math.min(95, Math.round(cur.relative_humidity_2m + 4))),
        windKmh: Math.round(d.wind_speed_10m_max[0] ?? 14),
        precipMm: +(d.precipitation_sum[0] ?? 0).toFixed(1),
        pressureHpa: baseMockRecord?.yesterday?.pressureHpa ?? Math.round(cur.surface_pressure),
        uvMax: Math.round(d.uv_index_max[0] ?? 4),
        recapNote: `Official past-day observation: ${yestMeta.label.toLowerCase()} with a high of ${formatTemp(d.temperature_2m_max[0])} and ${+(d.precipitation_sum[0] ?? 0).toFixed(1)} mm total precipitation.`
      },
      hourly: todayHourly.length ? todayHourly : (baseMockRecord?.hourly || []),
      forecast: fiveDay,
      officialSources: officialFallbackLinks
    };

    // Also add or update inside the JS array if user searched a new city
    const existingIdx = mockWeatherData.findIndex((c) => c.city.toLowerCase() === liveObj.city.toLowerCase());
    if (existingIdx >= 0) {
      mockWeatherData[existingIdx] = liveObj;
    } else {
      mockWeatherData.push(liveObj);
    }

    showStatusBanner(`Synced live Today & Yesterday official weather data for ${liveObj.city}, ${liveObj.country}.`);
    return liveObj;
  } catch (err) {
    console.warn('Live weather sync unavailable:', err);
    return null;
  } finally {
    state.isFetching = false;
    dom.liveSyncLabel.textContent = state.liveMode ? 'Live Sync ON' : 'Official Live Sync';
  }
}

// ==========================================================================
// Event Listeners & Autocomplete
// ==========================================================================
function updateAutocomplete() {
  const q = dom.cityInput.value.trim().toLowerCase();
  dom.clearInputBtn.hidden = !dom.cityInput.value;

  if (!q) {
    dom.autocompleteList.hidden = true;
    return;
  }

  const matches = mockWeatherData.filter(
    (c) => c.city.toLowerCase().includes(q) || c.country.toLowerCase().includes(q)
  );

  if (!matches.length) {
    dom.autocompleteList.hidden = true;
    return;
  }

  dom.autocompleteList.innerHTML = matches
    .slice(0, 6)
    .map(
      (m) => `
      <li class="autocomplete-item" role="option" data-city="${m.city}">
        <span><strong>${m.city}</strong>, ${m.country}</span>
        <span class="autocomplete-meta">${formatTemp(m.today.tempC)} · ${m.today.condition}</span>
      </li>`
    )
    .join('');

  dom.autocompleteList.querySelectorAll('.autocomplete-item').forEach((li) => {
    li.addEventListener('click', () => {
      dom.cityInput.value = li.dataset.city;
      selectCity(li.dataset.city);
    });
  });

  dom.autocompleteList.hidden = false;
}

function wireEvents() {
  dom.searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = dom.cityInput.value.trim();
    if (!val) {
      showStatusBanner('Please enter a city name (for example: Chennai, London, or Tokyo).', true);
      return;
    }
    selectCity(val);
  });

  dom.cityInput.addEventListener('input', () => {
    state.activeAutocompleteIdx = -1;
    updateAutocomplete();
  });

  dom.cityInput.addEventListener('keydown', (e) => {
    const items = Array.from(dom.autocompleteList.querySelectorAll('.autocomplete-item'));
    if (dom.autocompleteList.hidden || !items.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      state.activeAutocompleteIdx = (state.activeAutocompleteIdx + 1) % items.length;
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      state.activeAutocompleteIdx = (state.activeAutocompleteIdx - 1 + items.length) % items.length;
    } else if (e.key === 'Escape') {
      dom.autocompleteList.hidden = true;
      return;
    } else if (e.key === 'Enter' && state.activeAutocompleteIdx >= 0) {
      e.preventDefault();
      const chosen = items[state.activeAutocompleteIdx].dataset.city;
      dom.cityInput.value = chosen;
      selectCity(chosen);
      return;
    } else {
      return;
    }
    items.forEach((el, idx) => el.classList.toggle('active', idx === state.activeAutocompleteIdx));
  });

  dom.clearInputBtn.addEventListener('click', () => {
    dom.cityInput.value = '';
    dom.clearInputBtn.hidden = true;
    dom.autocompleteList.hidden = true;
    dom.cityInput.focus();
  });

  document.addEventListener('click', (e) => {
    if (!dom.searchForm.contains(e.target)) {
      dom.autocompleteList.hidden = true;
    }
  });

  dom.unitC.addEventListener('click', () => {
    if (state.unit === 'C') return;
    state.unit = 'C';
    dom.unitC.classList.add('active');
    dom.unitF.classList.remove('active');
    renderDashboard(state.currentCityData);
  });

  dom.unitF.addEventListener('click', () => {
    if (state.unit === 'F') return;
    state.unit = 'F';
    dom.unitF.classList.add('active');
    dom.unitC.classList.remove('active');
    renderDashboard(state.currentCityData);
  });

  dom.liveSyncBtn.addEventListener('click', async () => {
    state.liveMode = !state.liveMode;
    dom.liveSyncBtn.classList.toggle('is-live', state.liveMode);
    dom.liveSyncLabel.textContent = state.liveMode ? 'Live Sync ON' : 'Official Live Sync';

    if (state.liveMode) {
      await selectCity(state.currentCityData.city);
    } else {
      const mockMatch = findInMockArray(state.currentCityData.city);
      if (mockMatch) {
        mockMatch.isLiveSynced = false;
        renderDashboard(mockMatch);
      }
      showStatusBanner('Switched back to offline SkyCast JavaScript mock array mode.');
    }
  });
}

// Initialize SkyCast
weatherParticles.init();
wireEvents();
renderDashboard(mockWeatherData[0]);
