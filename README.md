# 🌤️ Projeto Previsão do Tempo

Um projeto web simples e modular para consultar previsões do tempo usando a **API Open-Meteo**, totalmente em HTML, CSS e JavaScript puro.

## 📋 Características

✅ **Busca de cidades** - Pesquise qualquer cidade do mundo  
✅ **Dados em tempo real** - Temperatura, sensação térmica, umidade  
✅ **Ícones visuais** - Emojis representando as condições climáticas  
✅ **Responsivo** - Funciona em desktop, tablet e mobile  
✅ **Interface moderna** - Design limpo e intuitivo com gradientes e animações  
✅ **Tratamento de erros** - Mensagens claras para cidades não encontradas  
✅ **Sem dependências** - Apenas JavaScript puro, sem frameworks  

## 📁 Estrutura do Projeto

```
projeto-clima/
│
├── index.html                 # Estrutura principal da aplicação
│
├── assets/
│   ├── css/
│   │   └── style.css         # Estilos da página
│   │
│   └── js/
│       ├── api.js            # Funções de consumo da API Open-Meteo
│       └── script.js         # Lógica da aplicação e eventos DOM
│
└── README.md                  # Documentação do projeto (este arquivo)
```

## 🚀 Como Usar

### 1. Abrir a Aplicação
- Simplesmente abra o arquivo `index.html` em um navegador moderno

### 2. Buscar uma Cidade
- Digite o nome de uma cidade no campo de entrada
- Clique no botão "Buscar" ou pressione Enter
- Aguarde o carregamento dos dados

### 3. Visualizar os Dados
A aplicação exibe:
- **Temperatura atual** em graus Celsius
- **Sensação térmica** (índice de calor/resfriamento)
- **Umidade relativa** do ar
- **Velocidade do vento** em km/h
- **Índice UV**
- **Horários de nascer e pôr do sol**
- **Ícone visual** representando as condições climáticas

## 🔌 API Utilizada

### Open-Meteo

A aplicação utiliza a **API Open-Meteo**, uma API pública e gratuita que não requer autenticação.

- **URL:** https://open-meteo.com/
- **Endpoints utilizados:**
  - `https://geocoding-api.open-meteo.com/v1/search` - Para buscar coordenadas da cidade
  - `https://api.open-meteo.com/v1/forecast` - Para obter dados climáticos

**Vantagens:**
- ✅ Gratuita e sem limite de requisições
- ✅ Não requer API key
- ✅ Rápida e confiável
- ✅ Cobertura global

## 📊 Dados Retornados

### Dados Climáticos Atuais

```javascript
{
  city: "São Paulo",           // Nome da cidade
  country: "Brazil",           // País
  temperature: 28,             // Temperatura em °C
  feelsLike: 32,              // Sensação térmica em °C
  humidity: 65,               // Umidade em %
  windSpeed: 12,              // Velocidade do vento em km/h
  uvIndex: 8.5,               // Índice UV
  weatherCode: 0,             // Código WMO de clima
  weatherDescription: "Céu limpo",  // Descrição do clima
  weatherEmoji: "☀️",          // Emoji do clima
  sunrise: "06:30",           // Horário de nascer do sol
  sunset: "18:45"             // Horário de pôr do sol
}
```

## 🎨 Codificação WMO de Clima

A aplicação usa o padrão **WMO (World Meteorological Organization)** para interpretar códigos climáticos:

| Código | Descrição | Emoji |
|--------|-----------|-------|
| 0 | Céu limpo | ☀️ |
| 1-2 | Parcialmente nublado | 🌤️ |
| 3 | Nublado | ☁️ |
| 45, 48 | Nevoeiro | 🌫️ |
| 51-67 | Garoa | 🌦️ |
| 71-77 | Neve | 🌨️ |
| 80-82 | Chuva | 🌧️ |
| 95-99 | Tempestade | ⛈️ |

## 💻 Tecnologias

- **HTML5** - Estrutura semântica
- **CSS3** - Estilos com gradientes e animações
- **JavaScript ES6+** - Lógica assíncrona com `fetch()` e `async/await`
- **API REST** - Consumo de dados via Open-Meteo

## 📱 Responsividade

A aplicação é totalmente responsiva:
- 📱 **Mobile** - Adaptado para telas pequenas
- 💻 **Desktop** - Layouts otimizados para telas grandes
- 📱 **Tablet** - Suporte total a dispositivos intermediários

## 🛡️ Tratamento de Erros

A aplicação lida com:
- ❌ Cidades não encontradas
- ❌ Erros de conexão com a internet
- ❌ Entradas vazias ou inválidas
- ❌ Respostas inesperadas da API

Todas as mensagens de erro são claras e visuais.

## 📝 Código Modular

O projeto segue princípios de boa prática:

### `api.js` - Módulo de API
```javascript
// Funções puras e reutilizáveis
getCoordinates(cityName)      // Busca coordenadas
getWeatherData(lat, lon)      // Obtém dados climáticos
searchCity(cityName)          // Função principal
interpretWeatherCode(code)    // Interpreta códigos WMO
```

### `script.js` - Lógica da Aplicação
```javascript
// Gerenciamento de UI
showLoading()                 // Mostra carregamento
showError(message)            // Exibe erro
updateWeatherUI(data)         // Atualiza interface

// Manipuladores de eventos
handleSearchFormSubmit(event)  // Processa busca
```

## 🔍 Exemplo de Uso

```html
<!-- Buscar uma cidade -->
<input type="text" placeholder="Digite o nome da cidade...">
<button>Buscar</button>

<!-- Resultado -->
<h2>São Paulo, Brazil</h2>
<p>28°C ☀️</p>
<p>Sensação térmica: 32°C</p>
<p>Umidade: 65%</p>
```

## 🎯 Funcionalidades Principais

### 1. Busca Geográfica
- Busca automática de coordenadas via Geocoding API
- Suporte a cidades em qualquer idioma
- Reconhecimento de capitais e cidades grandes

### 2. Dados Climáticos em Tempo Real
- Temperatura atual e sensação térmica
- Umidade relativa do ar
- Velocidade do vento
- Índice UV
- Informações de nascer/pôr do sol

### 3. Interface Intuitiva
- Formulário simples e direto
- Exibição clara dos dados
- Animações suaves
- Feedback visual de carregamento

### 4. Validação e Tratamento de Erros
- Validação de entrada de texto
- Mensagens de erro contextualizadas
- Timeout automático de mensagens de erro
- Logging para debugging

## 🚀 Melhorias Futuras

Possíveis expansões do projeto:

- 📍 Usar geolocalização do navegador
- 📅 Previsão de 7 dias
- 🌡️ Histórico de consultas
- 💾 Salvar cidades favoritas (localStorage)
- 🌐 Suporte a múltiplos idiomas
- 📊 Gráficos de temperatura
- 🎨 Tema escuro/claro
- 🔔 Alertas de clima extremo

## 📚 Recursos de Aprendizado

Este projeto é excelente para aprender:

- ✅ Como consumir APIs REST com `fetch()`
- ✅ Async/await em JavaScript
- ✅ Manipulação do DOM
- ✅ Tratamento de erros
- ✅ Design responsivo com CSS Grid/Flexbox
- ✅ Organização modular de código
- ✅ Boas práticas de desenvolvimento

## 🤝 Contribuições

Sinta-se livre para:
- Clonar este projeto
- Fazer melhorias
- Adicionar novos recursos
- Compartilhar suas modificações

## 📄 Licença

Este projeto é de código aberto e livre para uso educacional.

---

**Desenvolvido com ❤️ para aprendizado de desenvolvimento web**

Para dúvidas ou sugestões, consulte a documentação da [API Open-Meteo](https://open-meteo.com/).
