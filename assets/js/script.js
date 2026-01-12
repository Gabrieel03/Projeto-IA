/**
 * ============================================
 * MÓDULO PRINCIPAL - Lógica da Aplicação
 * ============================================
 * 
 * Responsável por:
 * - Gerenciar eventos do DOM
 * - Controlar a interface com o usuário
 * - Orquestrar chamadas à API
 */

// ============================================
// ELEMENTOS DO DOM
// ============================================

const searchForm = document.getElementById('searchForm');
const cityInput = document.getElementById('cityInput');
const loadingElement = document.getElementById('loading');
const errorMessageElement = document.getElementById('errorMessage');
const weatherSection = document.getElementById('weatherSection');

// Elementos de clima
const cityNameElement = document.getElementById('cityName');
const temperatureElement = document.getElementById('temperature');
const weatherConditionElement = document.getElementById('weatherCondition');
const weatherIconElement = document.getElementById('weatherIcon');
const feelsLikeElement = document.getElementById('feelsLike');
const humidityElement = document.getElementById('humidity');
const windSpeedElement = document.getElementById('windSpeed');
const uvIndexElement = document.getElementById('uvIndex');
const sunriseElement = document.getElementById('sunrise');
const sunsetElement = document.getElementById('sunset');

// ============================================
// FUNÇÕES UTILITÁRIAS
// ============================================

/**
 * Mostra o indicador de carregamento
 */
function showLoading() {
    loadingElement.classList.remove('hidden');
}

/**
 * Oculta o indicador de carregamento
 */
function hideLoading() {
    loadingElement.classList.add('hidden');
}

/**
 * Mostra uma mensagem de erro
 * 
 * @param {string} message - Mensagem a ser exibida
 */
function showError(message) {
    errorMessageElement.textContent = message;
    errorMessageElement.classList.remove('hidden');
    
    // Ocultar erro após 5 segundos
    setTimeout(() => {
        hideError();
    }, 5000);
}

/**
 * Oculta a mensagem de erro
 */
function hideError() {
    errorMessageElement.classList.add('hidden');
}

/**
 * Mostra a seção de clima
 */
function showWeatherSection() {
    weatherSection.classList.remove('hidden');
}

/**
 * Oculta a seção de clima
 */
function hideWeatherSection() {
    weatherSection.classList.add('hidden');
}

/**
 * Limpa a entrada de texto
 */
function clearInput() {
    cityInput.value = '';
}

/**
 * Formata a velocidade do vento com unidade
 * 
 * @param {number} speed - Velocidade em km/h
 * @returns {string} Velocidade formatada
 */
function formatWindSpeed(speed) {
    return `${speed} km/h`;
}

// ============================================
// FUNÇÕES DE ATUALIZAÇÃO DE DOM
// ============================================

/**
 * Atualiza a interface com os dados do clima
 * 
 * @param {Object} weatherData - Dados do clima retornados pela API
 */
function updateWeatherUI(weatherData) {
    // Atualizar cabeçalho
    cityNameElement.textContent = `${weatherData.city}, ${weatherData.country}`;
    temperatureElement.textContent = `${weatherData.temperature}°C`;
    weatherConditionElement.textContent = weatherData.weatherDescription;
    weatherIconElement.textContent = weatherData.weatherEmoji;

    // Atualizar detalhes
    feelsLikeElement.textContent = `${weatherData.feelsLike}°C`;
    humidityElement.textContent = `${weatherData.humidity}%`;
    windSpeedElement.textContent = formatWindSpeed(weatherData.windSpeed);
    uvIndexElement.textContent = weatherData.uvIndex;

    // Atualizar informações adicionais
    sunriseElement.textContent = `🌅 Nascer do sol: ${weatherData.sunrise}`;
    sunsetElement.textContent = `🌇 Pôr do sol: ${weatherData.sunset}`;

    // Mostrar seção de clima
    showWeatherSection();
}

// ============================================
// MANIPULADORES DE EVENTOS
// ============================================

/**
 * Manipula o evento de envio do formulário de busca
 * 
 * @param {Event} event - Evento do formulário
 */
async function handleSearchFormSubmit(event) {
    // Prevenir comportamento padrão do formulário
    event.preventDefault();

    // Obter valor da entrada
    const cityName = cityInput.value.trim();

    // Validar entrada
    if (cityName === '') {
        showError('Por favor, insira o nome de uma cidade');
        return;
    }

    // Limpar mensagens de erro anteriores
    hideError();

    // Mostrar indicador de carregamento
    showLoading();

    // Ocultar seção de clima anterior
    hideWeatherSection();

    try {
        // Buscar dados do clima
        const weatherData = await searchCity(cityName);

        // Verificar se a cidade foi encontrada
        if (weatherData === null) {
            showError(`❌ Cidade "${cityName}" não encontrada. Tente novamente!`);
            hideWeatherSection();
        } else {
            // Atualizar interface com dados
            updateWeatherUI(weatherData);
            
            // Limpar entrada
            clearInput();
            
            // Log para fins de debugging
            console.log('Dados do clima:', weatherData);
        }
    } catch (error) {
        // Mostrar mensagem de erro
        showError(`❌ Erro ao buscar dados. Verifique sua conexão com a internet e tente novamente.`);
        console.error('Erro:', error);
    } finally {
        // Sempre ocultar indicador de carregamento
        hideLoading();
    }
}

// ============================================
// INICIALIZAÇÃO
// ============================================

/**
 * Inicializa a aplicação
 * Adiciona listeners de eventos aos elementos do DOM
 */
function initializeApp() {
    // Adicionar listener ao formulário de busca
    searchForm.addEventListener('submit', handleSearchFormSubmit);

    // Permitir buscar ao clicar em "Enter" no input
    cityInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            handleSearchFormSubmit(event);
        }
    });

    // Log de inicialização
    console.log('✅ Aplicação inicializada com sucesso!');
}

// Executar inicialização quando o DOM está pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}
