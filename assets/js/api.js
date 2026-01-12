/**
 * ============================================
 * MÓDULO DE API - Open-Meteo
 * ============================================
 * 
 * Este módulo é responsável por consumir a API Open-Meteo
 * Fornece funções para:
 * - Buscar coordenadas de uma cidade
 * - Obter dados climáticos de uma localização
 * 
 * API: https://open-meteo.com/
 */

// URLs das APIs
const GEOCODING_API = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_API = 'https://api.open-meteo.com/v1/forecast';

/**
 * Busca as coordenadas (latitude e longitude) de uma cidade
 * 
 * @param {string} cityName - Nome da cidade a buscar
 * @returns {Promise<Object|null>} Objeto com latitude, longitude e nome, ou null se não encontrado
 */
async function getCoordinates(cityName) {
    try {
        // Validação básica
        if (!cityName || cityName.trim() === '') {
            throw new Error('Nome da cidade inválido');
        }

        // Fazer requisição para a API de geocódigo
        const response = await fetch(
            `${GEOCODING_API}?name=${encodeURIComponent(cityName)}&count=1&language=pt&format=json`
        );

        // Verificar se a resposta é válida
        if (!response.ok) {
            throw new Error(`Erro HTTP: ${response.status}`);
        }

        const data = await response.json();

        // Verificar se encontrou resultados
        if (!data.results || data.results.length === 0) {
            return null;
        }

        // Retornar os dados da primeira cidade encontrada
        const result = data.results[0];
        return {
            latitude: result.latitude,
            longitude: result.longitude,
            name: result.name,
            country: result.country || '',
            admin1: result.admin1 || '' // Estado/Região
        };
    } catch (error) {
        console.error('Erro ao buscar coordenadas:', error);
        throw error;
    }
}

/**
 * Obtém dados climáticos de uma localização
 * 
 * @param {number} latitude - Latitude da localização
 * @param {number} longitude - Longitude da localização
 * @returns {Promise<Object>} Objeto com dados climáticos
 */
async function getWeatherData(latitude, longitude) {
    try {
        // Parâmetros da API
        const params = new URLSearchParams({
            latitude: latitude,
            longitude: longitude,
            current: 'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,uv_index',
            daily: 'sunrise,sunset',
            temperature_unit: 'celsius',
            wind_speed_unit: 'kmh',
            timezone: 'auto'
        });

        // Fazer requisição para a API de previsão
        const response = await fetch(
            `${WEATHER_API}?${params.toString()}`
        );

        // Verificar se a resposta é válida
        if (!response.ok) {
            throw new Error(`Erro HTTP: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Erro ao buscar dados climáticos:', error);
        throw error;
    }
}

/**
 * Interpreta o código de clima e retorna descrição e emoji
 * 
 * WMO Weather interpretation codes:
 * 0 = Limpo
 * 1,2 = Parcialmente nublado
 * 3 = Nublado
 * 45,48 = Nevoeiro
 * 51-67 = Garoa
 * 71-77,80-82 = Chuva
 * 85,86 = Chuva com neve
 * 80-82 = Chuva
 * 95-99 = Tempestade
 * 
 * @param {number} code - Código WMO do clima
 * @returns {Object} Objeto com descrição e emoji
 */
function interpretWeatherCode(code) {
    const weatherMap = {
        0: { description: 'Céu limpo', emoji: '☀️' },
        1: { description: 'Principalmente limpo', emoji: '🌤️' },
        2: { description: 'Parcialmente nublado', emoji: '⛅' },
        3: { description: 'Nublado', emoji: '☁️' },
        45: { description: 'Nevoeiro', emoji: '🌫️' },
        48: { description: 'Nevoeiro geado', emoji: '🌫️' },
        51: { description: 'Garoa leve', emoji: '🌦️' },
        53: { description: 'Garoa moderada', emoji: '🌦️' },
        55: { description: 'Garoa densa', emoji: '🌦️' },
        61: { description: 'Chuva fraca', emoji: '🌧️' },
        63: { description: 'Chuva moderada', emoji: '🌧️' },
        65: { description: 'Chuva forte', emoji: '⛈️' },
        71: { description: 'Neve fraca', emoji: '🌨️' },
        73: { description: 'Neve moderada', emoji: '🌨️' },
        75: { description: 'Neve forte', emoji: '🌨️' },
        77: { description: 'Grãos de neve', emoji: '🌨️' },
        80: { description: 'Chuva com intervalos', emoji: '🌧️' },
        81: { description: 'Chuva com intervalos fortes', emoji: '⛈️' },
        82: { description: 'Chuva forte com intervalos', emoji: '⛈️' },
        85: { description: 'Neve com intervalos', emoji: '🌨️' },
        86: { description: 'Chuva e neve', emoji: '🌨️' },
        95: { description: 'Tempestade fraca', emoji: '⛈️' },
        96: { description: 'Tempestade com granizo fraco', emoji: '⛈️' },
        99: { description: 'Tempestade com granizo forte', emoji: '⛈️' }
    };

    return weatherMap[code] || { description: 'Desconhecido', emoji: '❓' };
}

/**
 * Formata a hora no padrão HH:MM
 * 
 * @param {string} timeString - String de tempo no formato ISO
 * @returns {string} Hora formatada
 */
function formatTime(timeString) {
    const date = new Date(timeString);
    return date.toLocaleTimeString('pt-BR', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: false 
    });
}

/**
 * Função principal que busca todo os dados de uma cidade
 * 
 * @param {string} cityName - Nome da cidade
 * @returns {Promise<Object|null>} Dados completos do clima ou null se cidade não encontrada
 */
async function searchCity(cityName) {
    try {
        // Buscar coordenadas da cidade
        const coordinates = await getCoordinates(cityName);
        
        if (!coordinates) {
            return null;
        }

        // Buscar dados climáticos
        const weatherData = await getWeatherData(coordinates.latitude, coordinates.longitude);

        // Processar dados climáticos
        const current = weatherData.current;
        const weatherInterpretation = interpretWeatherCode(current.weather_code);
        const sunrise = formatTime(weatherData.daily.sunrise[0]);
        const sunset = formatTime(weatherData.daily.sunset[0]);

        // Retornar dados formatados
        return {
            city: coordinates.name,
            country: coordinates.country,
            region: coordinates.admin1,
            latitude: coordinates.latitude,
            longitude: coordinates.longitude,
            temperature: Math.round(current.temperature_2m),
            feelsLike: Math.round(current.apparent_temperature),
            humidity: current.relative_humidity_2m,
            windSpeed: Math.round(current.wind_speed_10m),
            uvIndex: Math.round(current.uv_index * 10) / 10,
            weatherCode: current.weather_code,
            weatherDescription: weatherInterpretation.description,
            weatherEmoji: weatherInterpretation.emoji,
            sunrise: sunrise,
            sunset: sunset
        };
    } catch (error) {
        console.error('Erro ao buscar cidade:', error);
        throw error;
    }
}
