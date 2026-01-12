/**
 * Módulo Principal - Manipulação do DOM, Validações e Lógica da Aplicação
 * Versão aprimorada com validações em tempo real, dark mode e gráficos
 */

// ========================================
// Referências aos Elementos do DOM
// ========================================

const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const inputValidation = document.getElementById('inputValidation');
const loading = document.getElementById('loading');
const resultSection = document.getElementById('resultSection');
const suggestionsSection = document.getElementById('suggestionsSection');
const suggestionBtns = document.querySelectorAll('.suggestion-btn');
const themeToggle = document.getElementById('themeToggle');
const toast = document.getElementById('toast');
const suggestionsDropdown = document.getElementById('suggestions');

// Elementos dos resultados
const cityName = document.getElementById('cityName');
const countryName = document.getElementById('countryName');
const temperature = document.getElementById('temperature');
const weatherDescription = document.getElementById('weatherDescription');
const feelsLike = document.getElementById('feelsLike');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('windSpeed');
const pressure = document.getElementById('pressure');
const uvIndex = document.getElementById('uvIndex');
const lastUpdate = document.getElementById('lastUpdate');
const weatherIcon = document.getElementById('weatherIcon');

// ========================================
// Constantes
// ========================================

const LAST_CITY_KEY = 'lastSearchedCity';
const THEME_KEY = 'preferredTheme';
const CHART_INSTANCES = {};

// ========================================
// Inicialização
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    // Inicializa dark mode
    initDarkMode();

    // Listeners para o campo de busca
    cityInput.addEventListener('input', handleInputChange);
    cityInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });

    // Listener para o botão de busca
    searchBtn.addEventListener('click', handleSearch);

    // Listeners para os botões de sugestão
    suggestionBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const city = btn.getAttribute('data-city');
            cityInput.value = city;
            handleSearch();
        });
    });

    // Listener para dark mode
    themeToggle.addEventListener('click', toggleDarkMode);

    // Carrega a última cidade pesquisada
    loadLastSearchedCity();

    // Foca no input
    cityInput.focus();
});

// ========================================
// Dark Mode
// ========================================

/**
 * Inicializa o dark mode baseado em preferências salvas ou sistema
 */
function initDarkMode() {
    const savedTheme = localStorage.getItem(THEME_KEY);
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        enableDarkMode();
    }
}

/**
 * Ativa o dark mode
 */
function enableDarkMode() {
    document.body.classList.add('dark-mode');
    themeToggle.querySelector('.theme-icon').textContent = '☀️';
    localStorage.setItem(THEME_KEY, 'dark');
}

/**
 * Desativa o dark mode
 */
function disableDarkMode() {
    document.body.classList.remove('dark-mode');
    themeToggle.querySelector('.theme-icon').textContent = '🌙';
    localStorage.setItem(THEME_KEY, 'light');
}

/**
 * Alterna entre dark e light mode
 */
function toggleDarkMode() {
    if (document.body.classList.contains('dark-mode')) {
        disableDarkMode();
    } else {
        enableDarkMode();
    }
}

// ========================================
// Validações em Tempo Real
// ========================================

/**
 * Manipula mudanças no input com validação em tempo real
 */
function handleInputChange(e) {
    const value = e.target.value.trim();
    
    // Limpa mensagens de erro anteriores
    clearValidationError();

    if (value.length === 0) {
        return;
    }

    // Validações
    if (value.length < 2) {
        showValidationError('Digite pelo menos 2 caracteres');
        return;
    }

    // Verifica se contém apenas letras, espaços e acentos
    if (!/^[a-záàâãéèêíïóôõöúçñA-ZÁÀÂÃÉÈÊÍÏÓÔÕÖÚÇÑ\s-]+$/.test(value)) {
        showValidationError('Use apenas letras e espaços');
        return;
    }

    if (value.length > 50) {
        showValidationError('Nome da cidade muito longo');
        return;
    }
}

/**
 * Exibe mensagem de validação
 */
function showValidationError(message) {
    inputValidation.textContent = message;
    inputValidation.classList.add('show');
}

/**
 * Limpa mensagem de validação
 */
function clearValidationError() {
    inputValidation.classList.remove('show');
    inputValidation.textContent = '';
}

// ========================================
// Manipulador de Busca
// ========================================

/**
 * Manipula o evento de busca
 */
async function handleSearch() {
    const city = cityInput.value.trim();

    // Validações finais
    if (!city) {
        showToast('Por favor, informe uma cidade.', 'error');
        hideResults();
        return;
    }

    if (city.length < 2) {
        showToast('Nome da cidade deve ter pelo menos 2 caracteres.', 'error');
        hideResults();
        return;
    }

    showLoading();
    suggestionsDropdown.classList.add('hidden');

    try {
        const weatherData = await getWeatherByCity(city);
        saveLastSearchedCity(city);
        displayWeatherData(weatherData);
        showToast(`Clima de ${weatherData.location.name} carregado com sucesso!`, 'success');
    } catch (error) {
        showToast(error.message, 'error');
        hideResults();
    } finally {
        hideLoading();
    }
}

// ========================================
// Exibição de Dados
// ========================================

/**
 * Exibe os dados climáticos na interface com gráficos
 */
function displayWeatherData(weatherData) {
    const { location, weather } = weatherData;

    // Atualiza informações de localização
    animateTextUpdate(cityName, location.name);
    animateTextUpdate(countryName, location.country);

    // Atualiza ícone
    updateWeatherIcon(weather.weatherCode);

    // Atualiza temperatura
    animateNumberUpdate(temperature, weather.temperature);
    weatherDescription.textContent = weather.condition;
    feelsLike.textContent = `Sensação térmica: ${weather.apparentTemperature}°C`;

    // Atualiza detalhes
    animateNumberUpdate(humidity, weather.humidity, '%');
    animateNumberUpdate(windSpeed, weather.windSpeed, ' km/h');
    animateNumberUpdate(pressure, weather.pressure, ' hPa');
    uvIndex.textContent = formatUVIndex(weather.uvIndex);

    // Atualiza hora
    lastUpdate.textContent = `⏰ Última atualização: ${formatTime(weather.time)}`;

    // Gera gráficos
    createCharts(weather);

    // Mostra resultados
    showResults();
}

// ========================================
// Gráficos (Charts.js)
// ========================================

/**
 * Cria gráficos para exibição dos dados
 */
function createCharts(weather) {
    // Gráfico de Umidade
    createChart('humidityChart', 'Umidade', [weather.humidity], 'rgba(102, 126, 234, 0.5)');

    // Gráfico de Vento
    createChart('windChart', 'Vento', [weather.windSpeed], 'rgba(118, 75, 162, 0.5)');

    // Gráfico de Pressão
    createChart('pressureChart', 'Pressão', [weather.pressure], 'rgba(240, 147, 251, 0.5)');

    // Gauge UV
    updateUVGauge(weather.uvIndex);
}

/**
 * Cria um gráfico específico
 */
function createChart(elementId, label, data, backgroundColor) {
    const ctx = document.getElementById(elementId);
    if (!ctx) return;

    // Destrói gráfico anterior se existir
    if (CHART_INSTANCES[elementId]) {
        CHART_INSTANCES[elementId].destroy();
    }

    const isDarkMode = document.body.classList.contains('dark-mode');
    const textColor = isDarkMode ? '#e8eaed' : '#202124';

    CHART_INSTANCES[elementId] = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: [label, 'Restante'],
            datasets: [{
                data: [data[0], 100 - data[0]],
                backgroundColor: [
                    backgroundColor,
                    isDarkMode ? '#2c2c2c' : '#e8eaed'
                ],
                borderColor: isDarkMode ? '#1e1e1e' : '#ffffff',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

/**
 * Atualiza o gauge UV
 */
function updateUVGauge(uvValue) {
    const gauge = document.getElementById('uvGauge');
    if (!gauge) return;

    const percentage = Math.min((uvValue / 15) * 100, 100);
    const pseudo = gauge.style.setProperty('--width', percentage + '%');
    gauge.style.setProperty('width', percentage + '%', 'important');
}

// ========================================
// Funções de Animação
// ========================================

/**
 * Anima atualização de texto
 */
function animateTextUpdate(element, newText) {
    element.style.opacity = '0.5';
    element.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
        element.textContent = newText;
        element.style.opacity = '1';
        element.style.transform = 'scale(1)';
        element.style.transition = 'all 0.3s ease';
    }, 150);
}

/**
 * Anima atualização de números com contagem
 */
function animateNumberUpdate(element, targetValue, suffix = '') {
    const currentValue = parseInt(element.textContent) || 0;
    const step = (targetValue - currentValue) / 20;
    let current = currentValue;
    let count = 0;

    const interval = setInterval(() => {
        current += step;
        count++;

        if (count >= 20) {
            element.textContent = targetValue + suffix;
            clearInterval(interval);
        } else {
            element.textContent = Math.round(current) + suffix;
        }
    }, 30);
}

/**
 * Atualiza ícone do clima
 */
function updateWeatherIcon(weatherCode) {
    let icon = '🌤️';

    if (weatherCode === 0) icon = '☀️';
    else if (weatherCode === 1 || weatherCode === 2) icon = '⛅';
    else if (weatherCode === 3) icon = '☁️';
    else if (weatherCode === 45 || weatherCode === 48) icon = '🌫️';
    else if (weatherCode === 51 || weatherCode === 53 || weatherCode === 55) icon = '🌧️';
    else if (weatherCode === 61 || weatherCode === 63 || weatherCode === 65) icon = '🌧️';
    else if (weatherCode === 71 || weatherCode === 73 || weatherCode === 75) icon = '❄️';
    else if (weatherCode === 80 || weatherCode === 81 || weatherCode === 82) icon = '🌦️';
    else if (weatherCode === 85 || weatherCode === 86) icon = '🌨️';
    else if (weatherCode === 95 || weatherCode === 96 || weatherCode === 99) icon = '⛈️';

    weatherIcon.textContent = icon;
}

// ========================================
// Formatação
// ========================================

/**
 * Formata a hora
 */
function formatTime(date) {
    return date.toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
}

/**
 * Formata índice UV
 */
function formatUVIndex(uvValue) {
    const roundedValue = Math.round(uvValue * 10) / 10;
    let classification = '';

    if (uvValue < 3) classification = '(Baixo)';
    else if (uvValue < 6) classification = '(Moderado)';
    else if (uvValue < 8) classification = '(Alto)';
    else if (uvValue < 11) classification = '(Muito Alto)';
    else classification = '(Extremo)';

    return `${roundedValue} ${classification}`;
}

// ========================================
// Controle de UI
// ========================================

/**
 * Exibe loading
 */
function showLoading() {
    loading.classList.remove('hidden');
}

/**
 * Oculta loading
 */
function hideLoading() {
    loading.classList.add('hidden');
}

/**
 * Exibe resultados
 */
function showResults() {
    resultSection.classList.remove('hidden');
    suggestionsSection.classList.add('hidden');
    setTimeout(() => {
        resultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 300);
}

/**
 * Oculta resultados
 */
function hideResults() {
    resultSection.classList.add('hidden');
    suggestionsSection.classList.remove('hidden');
}

/**
 * Exibe notificação tipo toast
 */
function showToast(message, type = 'info') {
    toast.textContent = message;
    
    // Define cor baseado no tipo
    if (type === 'error') {
        toast.style.borderLeftColor = '#f5576c';
    } else if (type === 'success') {
        toast.style.borderLeftColor = '#4CAF50';
    } else {
        toast.style.borderLeftColor = '#667eea';
    }

    toast.classList.add('show');

    // Remove após 4 segundos
    setTimeout(() => {
        toast.classList.remove('show');
    }, 4000);
}

// ========================================
// LocalStorage
// ========================================

/**
 * Salva última cidade pesquisada
 */
function saveLastSearchedCity(city) {
    try {
        localStorage.setItem(LAST_CITY_KEY, city);
    } catch (error) {
        console.warn('Não foi possível salvar a última cidade:', error);
    }
}

/**
 * Carrega última cidade pesquisada
 */
function loadLastSearchedCity() {
    try {
        const lastCity = localStorage.getItem(LAST_CITY_KEY);
        if (lastCity) {
            cityInput.value = lastCity;
        }
    } catch (error) {
        console.warn('Não foi possível carregar a última cidade:', error);
    }
}
