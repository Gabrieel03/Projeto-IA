/**
 * Módulo API - Responsável por comunicação com a API Open-Meteo
 * 
 * Este módulo contém funções para buscar dados climáticos de cidades
 * utilizando a API gratuita do Open-Meteo (https://open-meteo.com/)
 */

// URL base da API Open-Meteo
const API_BASE_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_API_URL = 'https://api.open-meteo.com/v1/forecast';

/**
 * Busca coordenadas de uma cidade usando a API de Geocoding do Open-Meteo
 * 
 * @param {string} cityName - Nome da cidade para buscar
 * @returns {Promise<Object>} Objeto com dados da localização (latitude, longitude, nome, país)
 * @throws {Error} Se a cidade não for encontrada ou houver erro na requisição
 */
async function searchCity(cityName) {
    try {
        // Valida se o nome da cidade foi informado
        if (!cityName || cityName.trim() === '') {
            throw new Error('Por favor, informe uma cidade.');
        }

        // Realiza a requisição para buscar a cidade
        const response = await fetch(
            `${API_BASE_URL}?name=${encodeURIComponent(cityName)}&language=pt&count=1`
        );

        // Verifica se a requisição foi bem-sucedida
        if (!response.ok) {
            throw new Error('Erro ao buscar dados da API. Tente novamente.');
        }

        const data = await response.json();

        // Verifica se alguma cidade foi encontrada
        if (!data.results || data.results.length === 0) {
            throw new Error(`Não foi possível encontrar a cidade "${cityName}". Verifique a grafia e tente novamente.`);
        }

        // Retorna a primeira cidade encontrada
        const city = data.results[0];
        return {
            latitude: city.latitude,
            longitude: city.longitude,
            name: city.name,
            country: city.country || 'Desconhecido',
            region: city.admin1 || ''
        };
    } catch (error) {
        // Re-lança o erro para ser tratado no módulo principal
        throw new Error(error.message || 'Erro ao buscar a cidade.');
    }
}

/**
 * Busca dados climáticos atuais para coordenadas específicas
 * 
 * @param {number} latitude - Latitude da localização
 * @param {number} longitude - Longitude da localização
 * @returns {Promise<Object>} Objeto com dados climáticos (temperatura, vento, umidade, etc)
 * @throws {Error} Se houver erro na requisição
 */
async function getWeatherData(latitude, longitude) {
    try {
        // Realiza a requisição para obter dados climáticos
        const response = await fetch(
            `${WEATHER_API_URL}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,pressure_msl,uv_index&timezone=auto`
        );

        // Verifica se a requisição foi bem-sucedida
        if (!response.ok) {
            throw new Error('Erro ao buscar dados climáticos. Tente novamente.');
        }

        const data = await response.json();

        // Verifica se os dados foram retornados corretamente
        if (!data.current) {
            throw new Error('Dados climáticos incompletos. Tente novamente.');
        }

        return data.current;
    } catch (error) {
        // Re-lança o erro para ser tratado no módulo principal
        throw new Error(error.message || 'Erro ao buscar dados climáticos.');
    }
}

/**
 * Interpreta o código de condição climática para texto legível
 * Utiliza os códigos de condição do WMO (World Meteorological Organization)
 * 
 * @param {number} weatherCode - Código de condição climática do WMO
 * @returns {string} Descrição legível da condição climática
 */
function getWeatherDescription(weatherCode) {
    // Mapeamento dos códigos de condição climática do WMO
    const weatherCodes = {
        0: 'Céu limpo',
        1: 'Principalmente limpo',
        2: 'Parcialmente nublado',
        3: 'Nublado',
        45: 'Névoa',
        48: 'Névoa geada',
        51: 'Garoa leve',
        53: 'Garoa moderada',
        55: 'Garoa densa',
        61: 'Chuva fraca',
        63: 'Chuva moderada',
        65: 'Chuva forte',
        71: 'Neve fraca',
        73: 'Neve moderada',
        75: 'Neve forte',
        77: 'Grãos de neve',
        80: 'Chuva fraca intermitente',
        81: 'Chuva moderada intermitente',
        82: 'Chuva forte intermitente',
        85: 'Neve fraca intermitente',
        86: 'Neve forte intermitente',
        95: 'Tempestade',
        96: 'Tempestade com granizo fraco',
        99: 'Tempestade com granizo forte'
    };

    return weatherCodes[weatherCode] || 'Condição desconhecida';
}

/**
 * Busca todos os dados climáticos para uma cidade específica
 * Combina os resultados da busca de cidade com os dados climáticos
 * 
 * @param {string} cityName - Nome da cidade para buscar
 * @returns {Promise<Object>} Objeto completo com localização e dados climáticos
 * @throws {Error} Se houver erro em qualquer etapa
 */
async function getWeatherByCity(cityName) {
    try {
        // Primeiro: busca as coordenadas da cidade
        const cityData = await searchCity(cityName);

        // Segundo: busca os dados climáticos para essas coordenadas
        const weatherData = await getWeatherData(cityData.latitude, cityData.longitude);

        // Combina os dados de localização com os dados climáticos
        return {
            location: {
                name: cityData.name,
                country: cityData.country,
                region: cityData.region,
                latitude: cityData.latitude,
                longitude: cityData.longitude
            },
            weather: {
                temperature: Math.round(weatherData.temperature_2m),
                apparentTemperature: Math.round(weatherData.apparent_temperature),
                condition: getWeatherDescription(weatherData.weather_code),
                weatherCode: weatherData.weather_code,
                humidity: weatherData.relative_humidity_2m,
                windSpeed: Math.round(weatherData.wind_speed_10m),
                pressure: Math.round(weatherData.pressure_msl),
                uvIndex: weatherData.uv_index,
                time: new Date(weatherData.time)
            }
        };
    } catch (error) {
        throw new Error(error.message || 'Erro ao buscar dados climáticos.');
    }
}
