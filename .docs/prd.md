# PRD - Projeto Clima

## 1. Visão Geral do Produto

### 1.1 Objetivo

Desenvolver uma aplicação web para consulta de clima em tempo real, permitindo que o usuário digite o nome de uma cidade e visualize as principais informações meteorológicas dessa localização.

### 1.2 Escopo

- Busca de cidade via API de geocodificação (OpenMeteo Geocoding API)
- Consulta de dados meteorológicos atuais via API de previsão (OpenMeteo Forecast API)
- Exibição de informações em interface responsiva com design moderno
- Estados de loading, erro e empty state

### 1.3 Stack Tecnológica

- **Build Tool**: Vite
- **Linguagem**: TypeScript
- **Framework**: Vanilla JS (sem frameworks UI)
- **Estilização**: CSS nativo
- **APIs**: OpenMeteo (Geocoding + Forecast)

---

## 2. Requisitos Funcionais

### 2.1 Busca de Cidade (RF-01)

| ID      | Descrição                                                                                                         | Prioridade |
| ------- | ----------------------------------------------------------------------------------------------------------------- | ---------- |
| RF-01.1 | O usuário deve poder digitar o nome de uma cidade em um campo de busca centralizado no topo da página             | Alta       |
| RF-01.2 | A busca deve ser acionada via Enter ou botão de submit                                                            | Alta       |
| RF-01.3 | Durante a busca, deve ser exibido um estado de loading único (cobrindo as 2 requisições)                          | Alta       |
| RF-01.4 | A busca deve usar a API de Geocodificação do OpenMeteo com parâmetros: `language=pt`, `countryCode=BR`, `count=1` | Alta       |

### 2.2 Geocodificação (RF-02)

| ID      | Descrição                                                                                                 | Prioridade |
| ------- | --------------------------------------------------------------------------------------------------------- | ---------- |
| RF-02.1 | Extrair da resposta: `name`, `latitude`, `longitude`, `country_code`, `timezone`                          | Alta       |
| RF-02.2 | Se a API não retornar resultados (array `results` vazio ou ausente), tratar como "cidade não encontrada"  | Alta       |
| RF-02.3 | Validar se os parâmetros obrigatórios (latitude, longitude, timezone) estão presentes antes de prosseguir | Alta       |

### 2.3 Consulta de Clima (RF-03)

| ID      | Descrição                                                                                                                                                                                                                         | Prioridade |
| ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| RF-03.1 | Usar latitude, longitude e timezone obtidos para chamar a API de Forecast                                                                                                                                                         | Alta       |
| RF-03.2 | Parâmetros obrigatórios na requisição: `hourly=temperature_2m` e `current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation_probability,precipitation,wind_speed_10m,wind_direction_10m,weather_code` | Alta       |
| RF-03.3 | Extrair da resposta: objeto `current` (valores) e `current_units` (unidades)                                                                                                                                                      | Alta       |
| RF-03.4 | Se a API de clima falhar ou retornar dados incompletos, tratar como "clima não disponível"                                                                                                                                        | Alta       |

### 2.4 Exibição de Dados (RF-04)

| ID      | Descrição                                                                                                                                                   | Prioridade |
| ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| RF-04.1 | **Sidebar (esquerda)**: Temperatura atual, Nome da cidade + código do país, Data atual, Dia/Noite (baseado em `is_day`), Weather Code com descrição textual | Alta       |
| RF-04.2 | **Área Principal (direita)**: Humidade relativa, Temperatura aparente, Probabilidade de precipitação, Velocidade e direção do vento                         | Alta       |
| RF-04.3 | Traduzir `weather_code` para descrição legível usando mapeamento WMO fornecido                                                                              | Alta       |
| RF-04.4 | Exibir `is_day` como "Dia" (1) ou "Noite" (0)                                                                                                               | Alta       |

### 2.5 Estados da Interface (RF-05)

| ID      | Descrição                                                       | Prioridade |
| ------- | --------------------------------------------------------------- | ---------- |
| RF-05.1 | **Empty State**: Exibido antes de qualquer busca (sem dados)    | Alta       |
| RF-05.2 | **Loading State**: Durante as 2 requisições sequenciais         | Alta       |
| RF-05.3 | **Error State**: Cidade não encontrada ou falha na API de clima | Alta       |
| RF-05.4 | **Success State**: Dados exibidos no layout de 2 colunas        | Alta       |

---

## 3. Requisitos Não-Funcionais

### 3.1 Performance

- Tempo de resposta percebido < 3s (soma das 2 requisições)
- Bundle size otimizado (vanilla TS + Vite)

### 3.2 Usabilidade

- Interface responsiva (mobile-first)
- Feedback visual claro para cada estado
- Acessibilidade básica (labels, contraste, foco)

### 3.3 Confiabilidade

- Tratamento de erros de rede (timeout, falha de conexão)
- Validação de parâmetros antes das chamadas de API
- Fallback gracioso para dados ausentes

### 3.4 Manutenibilidade

- Separação de camadas: API (OpenMeteo functions) → Lógica de negócio → UI
- Tipagem TypeScript estrita
- Código modular e testável

---

## 4. Detalhes Técnicos

### 4.1 Arquitetura de Camadas

```
src/
├── api/
│   └── openmeteo.ts       # Funções de acesso à API OpenMeteo
├── services/
│   └── weather.ts         # Orquestração: geocoding + forecast
├── ui/
│   ├── components.ts      # Renderização de componentes
│   └── state.ts           # Gerenciamento de estado da UI
├── types/
│   └── index.ts           # Interfaces TypeScript
├── utils/
│   └── weather-codes.ts   # Mapeamento weather_code → descrição
├── main.ts                # Entry point
└── style.css              # Estilos globais
```

### 4.2 APIs OpenMeteo

#### 4.2.1 Geocoding API

- **Endpoint**: `https://geocoding-api.open-meteo.com/v1/search`
- **Parâmetros**:
  - `name`: string (nome da cidade digitado pelo usuário)
  - `language`: "pt"
  - `countryCode`: "BR"
  - `count`: 1
- **Resposta esperada**: Array `results` com objetos contendo `name`, `latitude`, `longitude`, `country_code`, `timezone`

#### 4.2.2 Forecast API

- **Endpoint**: `https://api.open-meteo.com/v1/forecast`
- **Parâmetros**:
  - `latitude`: number
  - `longitude`: number
  - `timezone`: string (ex: "America/Sao_Paulo")
  - `hourly`: "temperature_2m"
  - `current`: "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation_probability,precipitation,wind_speed_10m,wind_direction_10m,weather_code"
- **Resposta esperada**: Objeto com `current` (valores) e `current_units` (unidades)

### 4.3 Interfaces TypeScript

```typescript
// types/index.ts

interface GeocodingResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  elevation: number;
  feature_code: string;
  country_code: string;
  admin1_id: number;
  admin2_id: number;
  timezone: string;
  population: number;
  country_id: number;
  country: string;
  admin1: string;
  admin2: string;
}

interface GeocodingResponse {
  results: GeocodingResult[];
  generationtime_ms: number;
}

interface CurrentUnits {
  time: string;
  interval: string;
  temperature_2m: string;
  relative_humidity_2m: string;
  apparent_temperature: string;
  is_day: string;
  precipitation_probability: string;
  precipitation: string;
  wind_speed_10m: string;
  wind_direction_10m: string;
  weather_code: string;
}

interface CurrentWeather {
  time: string;
  interval: number;
  temperature_2m: number;
  relative_humidity_2m: number;
  apparent_temperature: number;
  is_day: number;
  precipitation_probability: number;
  precipitation: number;
  wind_speed_10m: number;
  wind_direction_10m: number;
  weather_code: number;
}

interface ForecastResponse {
  latitude: number;
  longitude: number;
  generationtime_ms: number;
  utc_offset_seconds: number;
  timezone: string;
  timezone_abbreviation: string;
  elevation: number;
  current_units: CurrentUnits;
  current: CurrentWeather;
  hourly_units: { time: string; temperature_2m: string };
  hourly: { time: string[]; temperature_2m: number[] };
}

interface WeatherDisplayData {
  city: string;
  countryCode: string;
  temperature: number;
  temperatureUnit: string;
  humidity: number;
  humidityUnit: string;
  apparentTemperature: number;
  apparentTempUnit: string;
  isDay: boolean;
  precipitationProbability: number;
  precipProbUnit: string;
  windSpeed: number;
  windSpeedUnit: string;
  windDirection: number;
  windDirectionUnit: string;
  weatherCode: number;
  weatherDescription: string;
  currentDate: string;
}
```

### 4.4 Funções da Camada API (`src/api/openmeteo.ts`)

```typescript
// Funções obrigatórias:

// Busca cidade por nome
async function searchCity(cityName: string): Promise<GeocodingResult | null>;

// Busca clima atual por coordenadas
async function fetchWeather(latitude: number, longitude: number, timezone: string): Promise<CurrentWeather | null>;

// Validação de parâmetros
function validateGeocodingParams(cityName: string): boolean;
function validateWeatherParams(latitude: number, longitude: number, timezone: string): boolean;
```

**Regras de validação**:

- Se parâmetros obrigatórios não vierem → retornar `null` (comportar como "não encontrado")
- Tratar erros de rede/http → retornar `null`
- Timeout sugerido: 10s por requisição

### 4.5 Mapeamento Weather Code (WMO)

```typescript
// utils/weather-codes.ts
const WEATHER_CODES: Record<number, string> = {
  0: "Céu limpo",
  1: "Principalmente limpo",
  2: "Parcialmente nublado",
  3: "Encoberto",
  45: "Nevoeiro",
  48: "Nevoeiro com deposição de geada",
  51: "Chuvisco leve",
  53: "Chuvisco moderado",
  55: "Chuvisco denso",
  56: "Chuvisco congelante leve",
  57: "Chuvisco congelante denso",
  61: "Chuva leve",
  63: "Chuva moderada",
  65: "Chuva forte",
  66: "Chuva congelante leve",
  67: "Chuva congelante forte",
  71: "Queda de neve leve",
  73: "Queda de neve moderada",
  75: "Queda de neve forte",
  77: "Grãos de neve",
  80: "Pancadas de chuva leves",
  81: "Pancadas de chuva moderadas",
  82: "Pancadas de chuva violentas",
  85: "Pancadas de neve leves",
  86: "Pancadas de neve fortes",
  95: "Tempestade",
  96: "Tempestade com granizo leve",
  97: "Tempestade forte",
  99: "Tempestade com granizo forte",
};

function getWeatherDescription(code: number): string;
```

### 4.6 Fluxo de Dados

```
User Input (city name)
       │
       ▼
validateGeocodingParams(cityName)
       │
       ├─► Inválido → Empty/Error State
       │
       ▼
searchCity(cityName) → GeocodingResult | null
       │
       ├─► Null → Error State "Cidade não encontrada"
       │
       ▼
validateWeatherParams(lat, lon, timezone)
       │
       ├─► Inválido → Error State
       │
       ▼
fetchWeather(lat, lon, timezone) → CurrentWeather | null
       │
       ├─► Null → Error State "Dados de clima indisponíveis"
       │
       ▼
Transform Data (merge current + current_units + weather description)
       │
       ▼
Render UI (Success State)
```

---

## 5. Especificações Visuais e UX

### 5.1 Layout Geral

```
┌─────────────────────────────────────────────────────────────┐
│                        BACKGROUND                             │
│  (cinza escuro - ex: #1a1a2e ou similar)                     │
│                                                               │
│   ┌─────────────────────────────────────────────────────┐   │
│   │              CAMPO DE BUSCA (centralizado)           │   │
│   │  [_______________________________________] [Buscar]  │   │
│   └─────────────────────────────────────────────────────┘   │
│                                                               │
│   ┌─────────────────────────────────────────────────────┐   │
│   │  CONTAINER PRINCIPAL (max-width: 800px, centralizado)│   │
│   │  fundo: branco gelo (ex: #f8f9fa), border-radius: 24px│   │
│   │                                                     │   │
│   │  ┌──────────────┐ ┌──────────────────────────────┐  │   │
│   │  │   SIDEBAR    │ │       ÁREA PRINCIPAL         │  │   │
│   │  │  (esquerda)  │ │        (direita)             │  │   │
│   │  │              │ │                              │  │   │
│   │  │ • Temperatura│ │ • Humidade Relativa          │  │   │
│   │  │ • Cidade/País│ │ • Temperatura Aparente       │  │   │
│   │  │ • Data Atual │ │ • Prob. Precipitação         │  │   │
│   │  │ • Dia/Noite  │ │ • Velocidade/Direção Vento   │  │   │
│   │  │ • Weather    │ │                              │  │   │
│   │  │   Code + Desc│ │                              │  │   │
│   │  └──────────────┘ └──────────────────────────────┘  │   │
│   └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

### 5.2 Cores e Estilo

| Elemento                | Especificação                                                         |
| ----------------------- | --------------------------------------------------------------------- |
| Background da página    | Cinza escuro (sugestão: `#1a1a2e` ou `#0f0f1a`)                       |
| Container principal     | Branco gelo (sugestão: `#f8f9fa` ou `#ffffff` com leve transparência) |
| Border radius container | 24px (bem arredondado)                                                |
| Max-width container     | 800px                                                                 |
| Sidebar background      | Levemente diferenciado (ex: `#f1f3f5` ou gradiente sutil)             |
| Texto principal         | Cinza escuro (ex: `#212529`)                                          |
| Texto secundário        | Cinza médio (ex: `#6c757d`)                                           |
| Acentos/Links           | Azul (ex: `#3b82f6`)                                                  |
| Loading spinner         | Cor de acento                                                         |
| Sombras                 | `box-shadow: 0 4px 20px rgba(0,0,0,0.1)`                              |

### 5.3 Tipografia

- **Fonte**: System font stack (`-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`)
- **Tamanhos**:
  - Temperatura principal (sidebar): 48-64px, peso bold
  - Labels: 14px, uppercase, letter-spacing 0.5px
  - Valores (área principal): 24-32px, peso semibold
  - Descrição weather code: 16px
  - Data: 14px

### 5.4 Responsividade

| Breakpoint | Comportamento                                     |
| ---------- | ------------------------------------------------- |
| > 768px    | Layout 2 colunas (sidebar + principal)            |
| ≤ 768px    | Layout 1 coluna (stack vertical), sidebar em cima |
| ≤ 480px    | Padding reduzido, tamanhos de fonte ajustados     |

### 5.5 Estados Visuais

#### Empty State

- Container principal vazio ou com mensagem centralizada
- Ícone ilustrativo (nuvem, lupa, etc.)
- Texto: "Digite o nome de uma cidade para ver o clima"
- Campo de busca focado automaticamente

#### Loading State

- Spinner centralizado no container principal
- Texto: "Buscando informações..."
- Campo de busca desabilitado durante loading

#### Error State

- Mensagem de erro clara
- Ícone de alerta
- Botão "Tentar novamente" (limpa e foca no campo de busca)
- Exemplos de mensagens:
  - "Cidade não encontrada. Verifique o nome e tente novamente."
  - "Não foi possível obter os dados do clima. Tente novamente mais tarde."
  - "Erro de conexão. Verifique sua internet."

#### Success State

- Layout 2 colunas preenchido com dados
- Animação suave de entrada (fade-in + slide-up)

### 5.6 Detalhes dos Componentes

#### Campo de Busca

- Input type="text", placeholder="Digite o nome da cidade..."
- Botão submit com ícone de lupa ou texto "Buscar"
- Enter submete o formulário
- Autofoco no carregamento inicial
- Limpar ao clicar no "X" (opcional)

#### Sidebar

```
┌─────────────────────────┐
│      24°C               │  ← Temperatura grande, destaque
│      São Carlos, BR     │  ← Cidade, País
│      30/11/2026         │  ← Data atual (locale pt-BR)
│      ☀️ Dia             │  ← Ícone + "Dia"/"Noite"
│      ☁️ Parcialmente    │  ← Weather code + descrição
│         nublado         │
└─────────────────────────┘
```

#### Área Principal (Grid 2x2 em desktop, 1x4 em mobile)

```
┌──────────────────┬──────────────────┐
│  💧 Humidade     │  🌡️ Sensação     │
│     97%          │      22°C        │
├──────────────────┼──────────────────┤
│  🌧️ Precipitação │  💨 Vento        │
│     84%          │   10.7 km/h 112° │
└──────────────────┴──────────────────┘
```

- Cada card: ícone + label + valor + unidade
- Ícones: SVG inline ou Unicode
- Unidades vindas da API (`current_units`)

---

## 6. Critérios de Aceitação

### 6.1 Funcionais

- [ ] Busca por nome de cidade funciona (mín. 3 cidades testadas)
- [ ] Geocodificação retorna lat/lon/timezone corretos
- [ ] API de clima retorna todos os 7 campos obrigatórios
- [ ] Weather code traduzido corretamente para português
- [ ] is_day exibido como "Dia"/"Noite"
- [ ] Empty state visível ao carregar a página
- [ ] Loading state durante as 2 requisições
- [ ] Error state para cidade não encontrada
- [ ] Error state para falha na API de clima
- [ ] Success state exibe todos os dados nos locais corretos

### 6.2 Técnicos

- [ ] Projeto builda sem erros TypeScript (`npm run build`)
- [ ] Lint passa (`npm run lint` se configurado)
- [ ] Código modular (camadas separadas)
- [ ] Funções de API validam parâmetros
- [ ] Tratamento de erros de rede (try/catch + timeout)
- [ ] Sem console.errors em produção

### 6.3 Visuais

- [ ] Background cinza escuro
- [ ] Container branco gelo, max-width 800px, border-radius 24px
- [ ] Layout 2 colunas em desktop, 1 coluna em mobile
- [ ] Tipografia e espaçamento consistentes
- [ ] Estados visuais distintos (empty, loading, error, success)
- [ ] Animações suaves de transição

---

## 7. Perguntas em Aberto (Para Alinhamento)

Antes de iniciar a implementação, preciso confirmar:

1. **Ícones**: Usar SVGs inline, Unicode emojis, ou biblioteca (ex: lucide, heroicons)?
2. **Datas**: Formato fixo `DD/MM/YYYY` ou usar `Intl.DateTimeFormat` locale pt-BR?
3. **Unidades de vento**: Exibir direção em graus (112°) ou cardinal (ESE)?
4. **Precipitação**: Mostrar também o valor em mm (`precipitation`) ou apenas probabilidade?
5. **Cache**: Implementar cache simples (sessionStorage) para evitar requisições repetidas?
6. **Debounce**: Adicionar debounce no input de busca (ex: 300ms)?
7. **Histórico**: Salvar últimas cidades buscadas no localStorage?
8. **Geolocalização**: Adicionar botão "Minha localização" (Navigator.geolocation API)?
9. **Tema**: Apenas tema escuro (conforme spec) ou suporte a light/dark?
10. **Testes**: Configurar Vitest para testes unitários das funções de API e utils?

---

## 8. Próximos Passos

1. Alinhar perguntas em aberto (Seção 7)
2. Configurar projeto Vite + TypeScript
3. Criar estrutura de pastas e arquivos base
4. Implementar camada de API (`openmeteo.ts`)
5. Implementar utils (weather-codes, validação)
6. Implementar serviço de orquestração (`weather.ts`)
7. Implementar UI components e state management
8. Estilização (CSS)
9. Testes manuais e ajustes finos
10. Build de produção

---

_Documento gerado em 2026-11-30 baseado no brain-dump.md_
