# 🌤️ Previsão do Tempo - Open-Meteo

Um projeto web simples, didático e responsivo para consultar a previsão do tempo de qualquer cidade no mundo, utilizando a API gratuita [Open-Meteo](https://open-meteo.com/).

## 📋 Características

✅ **Busca por Cidade**: Digite o nome de qualquer cidade para obter dados climáticos atualizados  
✅ **Informações Detalhadas**: Temperatura, sensação térmica, umidade, vento, pressão e índice UV  
✅ **Responsivo**: Design adaptável para desktop, tablet e celular  
✅ **Sem Dependências**: Puro HTML, CSS e JavaScript vanilla  
✅ **Tratamento de Erros**: Mensagens amigáveis para cenários de erro  
✅ **LocalStorage**: Salva a última cidade pesquisada  
✅ **Sugestões Rápidas**: Botões para cidades populares  
✅ **Animações Suaves**: Transições e efeitos visuais agradáveis  

---

## 📁 Estrutura do Projeto

```
versao 2/
├── index.html              # Estrutura HTML da página
├── assets/
│   ├── css/
│   │   └── style.css       # Estilos e layout responsivo
│   ├── js/
│   │   ├── api.js          # Requisições à API Open-Meteo
│   │   └── script.js       # Lógica principal e manipulação do DOM
│   └── img/
│       └── icons/          # Ícones (preparado para expansão)
└── README.md               # Este arquivo
```

---

## 🚀 Como Usar

### 1. Abrir o Projeto

Simplesmente abra o arquivo `index.html` em seu navegador:

```bash
# Navegador automático
start index.html  # Windows
open index.html   # macOS
```

Ou copie o caminho do arquivo para a barra de endereços do navegador.

### 2. Buscar uma Cidade

1. Digite o nome da cidade no campo de entrada
2. Clique no botão "Buscar" ou pressione **Enter**
3. Os dados climáticos serão exibidos instantaneamente

### 3. Usar Sugestões Rápidas

Clique em qualquer uma das cidades sugeridas na parte inferior para buscar rapidamente.

---

## 🔧 Tecnologias Utilizadas

| Tecnologia | Propósito |
|-----------|----------|
| **HTML5** | Estrutura semântica da página |
| **CSS3** | Estilos e design responsivo |
| **JavaScript ES6+** | Lógica interativa e consumo de API |
| **Fetch API** | Requisições HTTP assíncronas |
| **Open-Meteo API** | Dados climáticos gratuitos |

---

## 📚 Detalhes Técnicos

### APIs Utilizadas

#### 1. **Geocoding API** (Open-Meteo)
Converte nomes de cidades em coordenadas geográficas

```
GET https://geocoding-api.open-meteo.com/v1/search?name={city}&language=pt&count=1
```

#### 2. **Forecast API** (Open-Meteo)
Obtém dados climáticos para coordenadas específicas

```
GET https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current={params}
```

### Estrutura de Arquivos JavaScript

#### **api.js** - Camada de Requisições

Módulo responsável pela comunicação com a API:

- `searchCity(cityName)` - Busca coordenadas de uma cidade
- `getWeatherData(latitude, longitude)` - Busca dados climáticos
- `getWeatherDescription(weatherCode)` - Traduz códigos WMO
- `getWeatherByCity(cityName)` - Função principal que combina as anteriores

**Benefício**: Separação de responsabilidades, reutilizável em outros projetos

#### **script.js** - Lógica e Manipulação do DOM

Módulo responsável pela interatividade:

- `handleSearch()` - Processa a busca do usuário
- `displayWeatherData()` - Atualiza a interface com resultados
- Funções de formatação (`formatTime()`, `formatUVIndex()`)
- Funções de controle de UI (`showLoading()`, `showError()`)
- Funções de persistência (`saveLastSearchedCity()`, `loadLastSearchedCity()`)

**Benefício**: Código organizado e fácil de entender para iniciantes

---

## ⚠️ Tratamento de Erros

O projeto implementa tratamento para os seguintes cenários:

### 1. **Cidade Inválida**
```
"Não foi possível encontrar a cidade "Xyz". Verifique a grafia e tente novamente."
```

### 2. **Campo Vazio**
```
"Por favor, informe uma cidade."
```

### 3. **Falha na Requisição**
```
"Erro ao buscar dados da API. Tente novamente."
```

### 4. **Resposta Incompleta**
```
"Dados climáticos incompletos. Tente novamente."
```

---

## 🎨 Design Responsivo

O projeto utiliza **CSS Grid** e **Flexbox** para garantir responsividade:

- **Desktop (> 768px)**: Layout em coluna com informações lado a lado
- **Tablet (481px - 768px)**: Layout ajustado com grid adaptável
- **Mobile (≤ 480px)**: Layout de coluna única otimizado para toque

---

## 💾 Persistência de Dados

A aplicação salva a última cidade pesquisada no `localStorage`:

```javascript
// Salvo automaticamente ao buscar
localStorage.setItem('lastSearchedCity', 'São Paulo');

// Carregado ao abrir a página
const lastCity = localStorage.getItem('lastSearchedCity');
```

**Nota**: Pode ser descomentado em `script.js` para buscar automaticamente ao carregar.

---

## 🌍 Exemplos de Uso

### Cidades Testadas

- ✅ São Paulo, Brasil
- ✅ Rio de Janeiro, Brasil
- ✅ New York, EUA
- ✅ Londres, Reino Unido
- ✅ Tóquio, Japão
- ✅ Paris, França
- ✅ Sydney, Austrália

---

## 🚀 Propostas de Melhorias Futuras

### 📅 Previsão de 7 Dias
```javascript
// Adicionar parâmetro daily à API
daily: 'temperature_2m_max,temperature_2m_min,weather_code'
```

### 📍 Geolocalização do Navegador
```javascript
navigator.geolocation.getCurrentPosition((position) => {
    const { latitude, longitude } = position.coords;
    // Buscar clima para essas coordenadas
});
```

### 🌙 Modo Escuro
```css
/* Toggle dark mode com CSS variables */
body.dark-mode {
    --bg-color: #1a1a1a;
    --text-color: #fff;
}
```

### 🏠 Histórico de Cidades
```javascript
// Salvar múltiplas cidades pesquisadas
const cities = JSON.parse(localStorage.getItem('cityHistory')) || [];
cities.unshift(newCity);
localStorage.setItem('cityHistory', JSON.stringify(cities.slice(0, 5)));
```

### 🎨 Ícones Dinâmicos
```javascript
// Retornar ícones com base no código climático
function getWeatherIcon(weatherCode) {
    const iconMap = {
        0: '☀️',
        2: '⛅',
        3: '☁️',
        61: '🌧️',
        80: '🌦️',
        95: '⛈️'
    };
    return iconMap[weatherCode] || '🌡️';
}
```

### 🔔 Alertas de Tempo Severo
```javascript
// Notificar usuário sobre condições perigosas
if (uvIndex > 10) {
    showAlert('Índice UV muito alto! Use protetor solar.');
}
```

### 📱 App Instalável (PWA)
Adicionar `manifest.json` e service worker para instalar como aplicativo

### 🌐 Suporte a Múltiplos Idiomas
```javascript
const translations = {
    pt: { clear: 'Céu limpo', rain: 'Chuva' },
    en: { clear: 'Clear sky', rain: 'Rain' }
};
```

---

## 🐛 Troubleshooting

### O app não carrega dados
- ✅ Verifique sua conexão de internet
- ✅ Verifique se o navegador permite requisições CORS (a API Open-Meteo é CORS-enabled)
- ✅ Abra o console (F12) para verificar mensagens de erro

### localStorage não funciona
- ✅ Ative cookies no navegador
- ✅ Não use modo privado/incógnito
- ✅ Limpe o cache se necessário

### Cidade não encontrada
- ✅ Verifique a grafia em inglês (ex: "Sao Paulo" em vez de "São Paulo")
- ✅ Tente adicionar o país (ex: "São Paulo, Brasil")
- ✅ Use nomes oficiais da cidade

---

## 📖 Boas Práticas Implementadas

### 1. **Separação de Responsabilidades**
```javascript
// ✅ BOM: Cada arquivo tem uma função clara
// api.js → requisições
// script.js → DOM e lógica
```

### 2. **Async/Await**
```javascript
// ✅ BOM: Código legível e assíncrono
async function handleSearch() {
    const data = await getWeatherByCity(city);
}
```

### 3. **Tratamento de Erros**
```javascript
// ✅ BOM: Try/catch para capturar erros
try {
    const data = await getWeatherByCity(city);
} catch (error) {
    showError(error.message);
}
```

### 4. **Validação de Entrada**
```javascript
// ✅ BOM: Valida antes de requisitar
if (!city || city.trim() === '') {
    showError('Por favor, informe uma cidade.');
}
```

### 5. **Código Comentado**
```javascript
// ✅ BOM: Documentação clara em cada função
/**
 * Busca dados climáticos para uma cidade
 * @param {string} cityName - Nome da cidade
 * @returns {Promise<Object>} Dados climáticos
 */
```

### 6. **Nomes Semânticos**
```javascript
// ✅ BOM: Nomes descritivos e compreensíveis
const cityInput = document.getElementById('cityInput');
const weatherData = await getWeatherData(...);
```

### 7. **DRY (Don't Repeat Yourself)**
```javascript
// ✅ BOM: Funções reutilizáveis
function showError(message) { ... }
// Usada em múltiplos lugares sem duplicar código
```

---

## 📝 Licença

Este projeto é de código aberto e pode ser usado livremente para aprendizado e desenvolvimento pessoal.

---

## 🤝 Contribuições

Sinta-se livre para:
- 🍴 Fazer fork do projeto
- 🐛 Reportar bugs
- 💡 Sugerir melhorias
- 📚 Melhorar a documentação

---

## 📞 Suporte

Para dúvidas ou problemas:

1. Consulte a seção de **Troubleshooting**
2. Verifique a **Documentação Inline** do código
3. Teste no console do navegador (F12)

---

## 🙏 Agradecimentos

- **Open-Meteo** por fornecer uma API climática gratuita e confiável
- **WMO** (World Meteorological Organization) pelos códigos de condição climática

---

**Desenvolvido com ❤️ para ensinar JavaScript e consumo de APIs REST**

Última atualização: Janeiro 2026
