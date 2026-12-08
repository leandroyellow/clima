# Tasks - Projeto Clima

> **Referência**: Este documento deve ser lido em conjunto com o [PRD.md](./prd.md). As tarefas abaixo referenciam seções específicas do PRD para evitar duplicação de informações.

---

## Legenda

- `[ ]` = Não iniciado
- `[x]` = Concluído
- `🔴` = Bloqueador / Dependência
- `📋` = Referência ao PRD

---

## Fase 1: Setup e Configuração do Projeto

### Task 1.1: Inicializar projeto Vite + TypeScript

- [x] **Descrição**: Criar projeto Vite com template vanilla-ts
- [x] **Critério de aprovação**:
  - `npm create vite@latest clima -- --template vanilla-ts` executado com sucesso
  - `npm install` roda sem erros
  - `npm run dev` inicia servidor de desenvolvimento
  - `npm run build` gera build de produção sem erros TypeScript
- [ ] **Referência PRD**: [Seção 1.3 - Stack Tecnológica](./prd.md#13-stack-tecnológica), [Seção 8 - Próximos Passos item 2](./prd.md#8-próximos-passos)

### Task 1.2: Configurar estrutura de pastas conforme arquitetura

- [x] **Descrição**: Criar diretórios `src/api`, `src/services`, `src/ui`, `src/types`, `src/utils`
- [x] **Critério de aprovação**:
  - Estrutura de pastas corresponde exatamente à [Seção 4.1 - Arquitetura de Camadas](./prd.md#41-arquitetura-de-camadas)
  - Arquivos `.gitkeep` criados se necessário
- [ ] **Referência PRD**: [Seção 4.1](./prd.md#41-arquitetura-de-camadas)

### Task 1.3: Configurar ESLint + Prettier (opcional mas recomendado)

- [x] **Descrição**: Adicionar linting e formatação de código
- [x] **Critério de aprovação**:
  - `npm run lint` executa sem erros
  - `npm run format` formata código consistentemente
  - Configuração compatível com TypeScript strict mode
- [ ] **Referência PRD**: [Seção 6.2 - Critérios Técnicos](./prd.md#62-técnicos)

---

## Fase 2: Camada de Tipos (Types)

### Task 2.1: Criar interfaces TypeScript em `src/types/index.ts`

- [x] **Descrição**: Implementar todas as interfaces definidas na [Seção 4.3 - Interfaces TypeScript](./prd.md#43-interfaces-typescript)
- [x] **Critério de aprovação**:
  - Interfaces: `GeocodingResult`, `GeocodingResponse`, `CurrentUnits`, `CurrentWeather`, `ForecastResponse`, `WeatherDisplayData`
  - Tipagem estrita (sem `any`)
  - Exportadas corretamente para uso nas outras camadas
- [x] **Referência PRD**: [Seção 4.3](./prd.md#43-interfaces-typescript)

---

## Fase 3: Camada de Utils

### Task 3.1: Implementar mapeamento Weather Code (WMO) em `src/utils/weather-codes.ts`

- [ ] **Descrição**: Criar objeto `WEATHER_CODES` e função `getWeatherDescription(code: number): string`
- [ ] **Critério de aprovação**:
  - Mapeamento completo conforme [Seção 4.5 - Mapeamento Weather Code (WMO)](./prd.md#45-mapeamento-weather-code-wmo)
  - Função retorna descrição em português para códigos válidos
  - Função retorna "Desconhecido" ou similar para códigos não mapeados
  - Testes manuais: `getWeatherDescription(0)` → "Céu limpo", `getWeatherDescription(95)` → "Tempestade"
- [ ] **Referência PRD**: [Seção 4.5](./prd.md#45-mapeamento-weather-code-wmo), [RF-04.3](./prd.md#24-exibição-de-dados-rf-04)

---

## Fase 4: Camada de API (OpenMeteo)

### Task 4.1: Implementar `validateGeocodingParams` em `src/api/openmeteo.ts`

- [ ] **Descrição**: Validar parâmetros de entrada para busca de cidade
- [ ] **Critério de aprovação**:
  - Retorna `true` para cityName não vazio e string válida
  - Retorna `false` para string vazia, undefined, null, ou apenas whitespace
  - Conforme [Seção 4.4 - Regras de validação](./prd.md#44-funções-da-camada-api-srcapiopenmeteots)
- [ ] **Referência PRD**: [Seção 4.4](./prd.md#44-funções-da-camada-api-srcapiopenmeteots), [RF-02.3](./prd.md#22-geocodificação-rf-02)

### Task 4.2: Implementar `validateWeatherParams` em `src/api/openmeteo.ts`

- [ ] **Descrição**: Validar latitude, longitude e timezone antes de chamar Forecast API
- [ ] **Critério de aprovação**:
  - Retorna `true` se: latitude entre -90 e 90, longitude entre -180 e 180, timezone string não vazia
  - Retorna `false` caso contrário
  - Conforme [Seção 4.4 - Regras de validação](./prd.md#44-funções-da-camada-api-srcapiopenmeteots)
- [ ] **Referência PRD**: [Seção 4.4](./prd.md#44-funções-da-camada-api-srcapiopenmeteots), [RF-02.3](./prd.md#22-geocodificação-rf-02)

### Task 4.3: Implementar `searchCity(cityName: string)` em `src/api/openmeteo.ts`

- [ ] **Descrição**: Chamar Geocoding API do OpenMeteo com parâmetros obrigatórios
- [ ] **Critério de aprovação**:
  - Endpoint: `https://geocoding-api.open-meteo.com/v1/search`
  - Parâmetros: `name`, `language=pt`, `countryCode=BR`, `count=1` (conforme [RF-01.4](./prd.md#21-busca-de-cidade-rf-01))
  - Timeout de 10s (conforme [Seção 4.4](./prd.md#44-funções-da-camada-api-srcapiopenmeteots))
  - Retorna `GeocodingResult | null` (primeiro resultado do array `results`)
  - Retorna `null` se array `results` vazio/ausente (conforme [RF-02.2](./prd.md#22-geocodificação-rf-02))
  - Trata erros de rede/http retornando `null`
  - Extrai: `name`, `latitude`, `longitude`, `country_code`, `timezone` (conforme [RF-02.1](./prd.md#22-geocodificação-rf-02))
- [ ] **Referência PRD**: [Seção 4.2.1](./prd.md#421-geocoding-api), [Seção 4.4](./prd.md#44-funções-da-camada-api-srcapiopenmeteots), [RF-01.4](./prd.md#21-busca-de-cidade-rf-01), [RF-02.1](./prd.md#22-geocodificação-rf-02), [RF-02.2](./prd.md#22-geocodificação-rf-02)

### Task 4.4: Implementar `fetchWeather(latitude, longitude, timezone)` em `src/api/openmeteo.ts`

- [ ] **Descrição**: Chamar Forecast API do OpenMeteo com parâmetros obrigatórios
- [ ] **Critério de aprovação**:
  - Endpoint: `https://api.open-meteo.com/v1/forecast`
  - Parâmetros obrigatórios: `latitude`, `longitude`, `timezone`, `hourly=temperature_2m`, `current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation_probability,precipitation,wind_speed_10m,wind_direction_10m,weather_code` (conforme [RF-03.2](./prd.md#23-consulta-de-clima-rf-03))
  - Timeout de 10s
  - Retorna `CurrentWeather | null` (objeto `current` da resposta)
  - Retorna `null` se API falhar ou dados incompletos (conforme [RF-03.4](./prd.md#23-consulta-de-clima-rf-03))
  - Extrai `current` (valores) e `current_units` (unidades) (conforme [RF-03.3](./prd.md#23-consulta-de-clima-rf-03))
- [ ] **Referência PRD**: [Seção 4.2.2](./prd.md#422-forecast-api), [Seção 4.4](./prd.md#44-funções-da-camada-api-srcapiopenmeteots), [RF-03.1](./prd.md#23-consulta-de-clima-rf-03), [RF-03.2](./prd.md#23-consulta-de-clima-rf-03), [RF-03.3](./prd.md#23-consulta-de-clima-rf-03), [RF-03.4](./prd.md#23-consulta-de-clima-rf-03)

---

## Fase 5: Camada de Serviço (Orquestração)

### Task 5.1: Implementar `getWeatherForCity(cityName: string)` em `src/services/weather.ts`

- [ ] **Descrição**: Orquestrar fluxo completo: validação → geocodificação → validação → forecast → transformação
- [ ] **Critério de aprovação**:
  - Implementa fluxo exato da [Seção 4.6 - Fluxo de Dados](./prd.md#46-fluxo-de-dados)
  - Chama `validateGeocodingParams` → `searchCity` → `validateWeatherParams` → `fetchWeather`
  - Retorna `WeatherDisplayData | null` com dados transformados (merge current + current_units + weather description)
  - Usa `getWeatherDescription` de `weather-codes.ts` para traduzir weather_code
  - Converte `is_day` (0/1) para boolean `isDay`
  - Formata data atual em pt-BR (usar `Intl.DateTimeFormat('pt-BR').format(new Date())`)
  - Retorna `null` em qualquer etapa de falha (propaga erro para UI)
- [ ] **Referência PRD**: [Seção 4.6](./prd.md#46-fluxo-de-dados), [RF-04.3](./prd.md#24-exibição-de-dados-rf-04), [RF-04.4](./prd.md#24-exibição-de-dados-rf-04)

---

## Fase 6: Camada de UI - Estado e Componentes

### Task 6.1: Implementar gerenciamento de estado em `src/ui/state.ts`

- [ ] **Descrição**: Criar estado da aplicação (empty, loading, error, success) e funções de transição
- [ ] **Critério de aprovação**:
  - Enum/Type para `AppState`: `'empty' | 'loading' | 'error' | 'success'`
  - Estado reativo simples (pode usar objeto com listeners ou signals)
  - Funções: `setState(state)`, `getState()`, `subscribe(callback)`
  - Estado inicial: `'empty'`
  - Conforme [RF-05](./prd.md#25-estados-da-interface-rf-05)
- [ ] **Referência PRD**: [RF-05](./prd.md#25-estados-da-interface-rf-05), [Seção 5.5 - Estados Visuais](./prd.md#55-estados-visuais)

### Task 6.2: Implementar componente de Busca em `src/ui/components.ts`

- [ ] **Descrição**: Renderizar campo de busca com input + botão submit
- [ ] **Critério de aprovação**:
  - Input type="text", placeholder="Digite o nome da cidade..."
  - Botão submit com texto "Buscar" ou ícone de lupa
  - Enter submete formulário (conforme [RF-01.2](./prd.md#21-busca-de-cidade-rf-01))
  - Autofoco no carregamento inicial (conforme [Seção 5.6](./prd.md#56-detalhes-dos-componentes))
  - Desabilitado durante loading state
  - Callback `onSearch(cityName: string)` para integração com service
  - Conforme [Seção 5.6 - Campo de Busca](./prd.md#56-detalhes-dos-componentes)
- [ ] **Referência PRD**: [RF-01.1](./prd.md#21-busca-de-cidade-rf-01), [RF-01.2](./prd.md#21-busca-de-cidade-rf-01), [Seção 5.6](./prd.md#56-detalhes-dos-componentes)

### Task 6.3: Implementar componente Empty State em `src/ui/components.ts`

- [ ] **Descrição**: Renderizar estado vazio inicial
- [ ] **Critério de aprovação**:
  - Mensagem: "Digite o nome de uma cidade para ver o clima"
  - Ícone ilustrativo (Unicode: 🌤️ ou 🔍)
  - Centralizado no container principal
  - Conforme [Seção 5.5 - Empty State](./prd.md#55-estados-visuais)
- [ ] **Referência PRD**: [RF-05.1](./prd.md#25-estados-da-interface-rf-05), [Seção 5.5](./prd.md#55-estados-visuais)

### Task 6.4: Implementar componente Loading State em `src/ui/components.ts`

- [ ] **Descrição**: Renderizar spinner + texto durante requisições
- [ ] **Critério de aprovação**:
  - Spinner CSS animado (cor de acento `#3b82f6`)
  - Texto: "Buscando informações..."
  - Centralizado no container principal
  - Campo de busca desabilitado
  - Conforme [Seção 5.5 - Loading State](./prd.md#55-estados-visuais)
- [ ] **Referência PRD**: [RF-05.2](./prd.md#25-estados-da-interface-rf-05), [Seção 5.5](./prd.md#55-estados-visuais)

### Task 6.5: Implementar componente Error State em `src/ui/components.ts`

- [ ] **Descrição**: Renderizar mensagem de erro + botão "Tentar novamente"
- [ ] **Critério de aprovação**:
  - Aceita parâmetro `message: string` para mensagens diferentes
  - Ícone de alerta (Unicode: ⚠️)
  - Botão "Tentar novamente" que limpa erro e foca no campo de busca
  - Mensagens conforme [Seção 5.5 - Error State](./prd.md#55-estados-visuais):
    - "Cidade não encontrada. Verifique o nome e tente novamente."
    - "Não foi possível obter os dados do clima. Tente novamente mais tarde."
    - "Erro de conexão. Verifique sua internet."
  - Conforme [Seção 5.5](./prd.md#55-estados-visuais)
- [ ] **Referência PRD**: [RF-05.3](./prd.md#25-estados-da-interface-rf-05), [Seção 5.5](./prd.md#55-estados-visuais)

### Task 6.6: Implementar componente Success State (Sidebar) em `src/ui/components.ts`

- [ ] **Descrição**: Renderizar sidebar esquerda com dados principais
- [ ] **Critério de aprovação**:
  - Temperatura grande (48-64px, bold) com unidade
  - Cidade + código do país (ex: "São Carlos, BR")
  - Data atual formatada pt-BR (DD/MM/YYYY)
  - Dia/Noite com ícone + texto (☀️ Dia / 🌙 Noite) baseado em `isDay`
  - Weather code + descrição textual (ex: "☁️ Parcialmente nublado")
  - Background levemente diferenciado (`#f1f3f5` ou gradiente sutil)
  - Conforme [RF-04.1](./prd.md#24-exibição-de-dados-rf-04), [Seção 5.6 - Sidebar](./prd.md#56-detalhes-dos-componentes)
- [ ] **Referência PRD**: [RF-04.1](./prd.md#24-exibição-de-dados-rf-04), [RF-04.4](./prd.md#24-exibição-de-dados-rf-04), [Seção 5.6](./prd.md#56-detalhes-dos-componentes)

### Task 6.7: Implementar componente Success State (Área Principal) em `src/ui/components.ts`

- [ ] **Descrição**: Renderizar grid 2x2 (desktop) / 1x4 (mobile) com cards de dados
- [ ] **Critério de aprovação**:
  - 4 cards: Humidade, Sensação, Precipitação, Vento
  - Cada card: ícone + label + valor + unidade (unidades vindas da API `current_units`)
  - Ícones Unicode: 💧 🌡️ 🌧️ 💨
  - Vento: velocidade + direção em graus (ex: "10.7 km/h 112°")
  - Grid responsivo: 2 colunas > 768px, 1 coluna ≤ 768px
  - Conforme [RF-04.2](./prd.md#24-exibição-de-dados-rf-04), [Seção 5.6 - Área Principal](./prd.md#56-detalhes-dos-componentes), [Seção 5.4 - Responsividade](./prd.md#54-responsividade)
- [ ] **Referência PRD**: [RF-04.2](./prd.md#24-exibição-de-dados-rf-04), [Seção 5.4](./prd.md#54-responsividade), [Seção 5.6](./prd.md#56-detalhes-dos-componentes)

---

## Fase 7: Estilização (CSS)

### Task 7.1: Implementar estilos base e reset em `src/style.css`

- [ ] **Descrição**: CSS reset, variáveis CSS, tipografia system font stack
- [ ] **Critério de aprovação**:
  - Variáveis CSS para cores conforme [Seção 5.2 - Cores e Estilo](./prd.md#52-cores-e-estilo)
  - Font stack: `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`
  - Box-sizing border-box global
  - Margin/padding reset
- [ ] **Referência PRD**: [Seção 5.2](./prd.md#52-cores-e-estilo), [Seção 5.3 - Tipografia](./prd.md#53-tipografia)

### Task 7.2: Implementar layout principal (background, container, search) em `src/style.css`

- [ ] **Descrição**: Estilos do background, container principal (max-width 800px, border-radius 24px), campo de busca centralizado
- [ ] **Critério de aprovação**:
  - Background página: `#1a1a2e` ou `#0f0f1a`
  - Container: `#f8f9fa`, max-width 800px, border-radius 24px, box-shadow `0 4px 20px rgba(0,0,0,0.1)`
  - Campo de busca centralizado no topo com espaçamento adequado
  - Conforme [Seção 5.1 - Layout Geral](./prd.md#51-layout-geral), [Seção 5.2](./prd.md#52-cores-e-estilo)
- [ ] **Referência PRD**: [Seção 5.1](./prd.md#51-layout-geral), [Seção 5.2](./prd.md#52-cores-e-estilo)

### Task 7.3: Implementar estilos dos estados (empty, loading, error, success) em `src/style.css`

- [ ] **Descrição**: Estilos visuais distintos para cada estado da UI
- [ ] **Critério de aprovação**:
  - Empty: centralizado, ícone grande, texto secundário
  - Loading: spinner animado (keyframes), texto centralizado
  - Error: vermelho suave, ícone alerta, botão destacado
  - Success: animação fade-in + slide-up (keyframes)
  - Transições suaves entre estados (0.3s ease)
  - Conforme [Seção 5.5 - Estados Visuais](./prd.md#55-estados-visuais)
- [ ] **Referência PRD**: [Seção 5.5](./prd.md#55-estados-visuais)

### Task 7.4: Implementar estilos Sidebar e Área Principal em `src/style.css`

- [ ] **Descrição**: Layout 2 colunas, tipografia, cards, responsividade
- [ ] **Critério de aprovação**:
  - Sidebar: background `#f1f3f5`, padding generoso, temperatura 48-64px bold
  - Área Principal: grid 2x2 (desktop), gap adequado
  - Cards: padding, border-radius 12px, background branco, sombra sutil
  - Labels: 14px, uppercase, letter-spacing 0.5px, cor `#6c757d`
  - Valores: 24-32px, semibold, cor `#212529`
  - Breakpoints: >768px (2 colunas), ≤768px (1 coluna), ≤480px (padding reduzido)
  - Conforme [Seção 5.1](./prd.md#51-layout-geral), [Seção 5.3](./prd.md#53-tipografia), [Seção 5.4](./prd.md#54-responsividade), [Seção 5.6](./prd.md#56-detalhes-dos-componentes)
- [ ] **Referência PRD**: [Seção 5.1](./prd.md#51-layout-geral), [Seção 5.3](./prd.md#53-tipografia), [Seção 5.4](./prd.md#54-responsividade), [Seção 5.6](./prd.md#56-detalhes-dos-componentes)

---

## Fase 8: Integração e Entry Point

### Task 8.1: Implementar `src/main.ts` - Ponto de entrada

- [ ] **Descrição**: Inicializar app, conectar UI com Service, gerenciar ciclo de vida
- [ ] **Critério de aprovação**:
  - Importa e inicializa estado (`src/ui/state.ts`)
  - Renderiza componentes iniciais (busca + empty state)
  - Event listener no formulário de busca → chama `getWeatherForCity(cityName)`
  - Durante busca: seta estado `loading`
  - Sucesso: transforma dados → seta estado `success` → renderiza sidebar + área principal
  - Erro: seta estado `error` com mensagem apropriada
  - Botão "Tentar novamente" reseta para empty state e foca input
  - Campo de busca autofocado no load inicial
  - Conforme [Seção 4.6 - Fluxo de Dados](./prd.md#46-fluxo-de-dados), [RF-01.3](./prd.md#21-busca-de-cidade-rf-01)
- [ ] **Referência PRD**: [Seção 4.6](./prd.md#46-fluxo-de-dados), [RF-01.3](./prd.md#21-busca-de-cidade-rf-01), [RF-05](./prd.md#25-estados-da-interface-rf-05)

### Task 8.2: Atualizar `index.html` com estrutura semântica

- [ ] **Descrição**: HTML base com meta tags, viewport, título, container raiz
- [ ] **Critério de aprovação**:
  - `<meta charset="UTF-8">`, `<meta name="viewport" content="width=device-width, initial-scale=1.0">`
  - Título: "Clima - Consulta de Tempo em Tempo Real"
  - Container raiz `<div id="app"></div>` para montagem da aplicação
  - Link para `style.css` (ou Vite injeta automaticamente)
  - Conforme boas práticas + [Seção 5.1](./prd.md#51-layout-geral)
- [ ] **Referência PRD**: [Seção 5.1](./prd.md#51-layout-geral)

---

## Fase 9: Testes e Validação

### Task 9.1: Testes manuais de integração (mín. 3 cidades)

- [ ] **Descrição**: Validar fluxo completo com cidades reais
- [ ] **Critério de aprovação**:
  - Testar: "São Paulo", "Rio de Janeiro", "Brasília" (ou outras 3 cidades brasileiras)
  - Verificar: geocodificação retorna lat/lon/timezone corretos
  - Verificar: API de clima retorna todos os 7 campos obrigatórios
  - Verificar: weather code traduzido corretamente
  - Verificar: is_day exibido como "Dia"/"Noite"
  - Verificar: todos os estados (empty, loading, error, success) funcionam
  - Conforme [Seção 6.1 - Critérios Funcionais](./prd.md#61-funcionais)
- [ ] **Referência PRD**: [Seção 6.1](./prd.md#61-funcionais)

### Task 9.2: Validação técnica (build, lint, TypeScript)

- [ ] **Descrição**: Verificar critérios técnicos de aceitação
- [ ] **Critério de aprovação**:
  - `npm run build` executa sem erros TypeScript
  - `npm run lint` passa (se configurado na Task 1.3)
  - Código modular (camadas separadas conforme arquitetura)
  - Funções de API validam parâmetros
  - Tratamento de erros de rede (try/catch + timeout)
  - Sem console.errors em produção
  - Conforme [Seção 6.2 - Critérios Técnicos](./prd.md#62-técnicos)
- [ ] **Referência PRD**: [Seção 6.2](./prd.md#62-técnicos)

### Task 9.3: Validação visual e responsividade

- [ ] **Descrição**: Verificar critérios visuais em diferentes viewports
- [ ] **Critério de aprovação**:
  - Background cinza escuro
  - Container branco gelo, max-width 800px, border-radius 24px
  - Layout 2 colunas em desktop (>768px), 1 coluna em mobile (≤768px)
  - Tipografia e espaçamento consistentes
  - Estados visuais distintos (empty, loading, error, success)
  - Animações suaves de transição
  - Testado em: desktop (1920px), tablet (768px), mobile (375px)
  - Conforme [Seção 6.3 - Critérios Visuais](./prd.md#63-visuais)
- [ ] **Referência PRD**: [Seção 6.3](./prd.md#63-visuais)

---

## Fase 10: Build de Produção e Entrega

### Task 10.1: Gerar build de produção otimizado

- [ ] **Descrição**: Executar build final e validar output
- [ ] **Critério de aprovação**:
  - `npm run build` gera pasta `dist/` com assets otimizados
  - Bundle size razoável (vanilla TS + Vite)
  - Arquivos minificados (JS, CSS)
  - Source maps gerados (para debugging)
  - Conforme [Seção 3.1 - Performance](./prd.md#31-performance), [Seção 8 - Item 10](./prd.md#8-próximos-passos)
- [ ] **Referência PRD**: [Seção 3.1](./prd.md#31-performance), [Seção 8](./prd.md#8-próximos-passos)

### Task 10.2: Validar build de produção localmente

- [ ] **Descrição**: Servir build de produção e testar
- [ ] **Critério de aprovação**:
  - `npx serve dist` ou `vite preview` funciona
  - Aplicação carrega e funciona idêntico ao dev
  - Sem erros no console do navegador
  - Conforme [Seção 6.2](./prd.md#62-técnicos)
- [ ] **Referência PRD**: [Seção 6.2](./prd.md#62-técnicos)

---

## Perguntas em Aberto (do PRD Seção 7) - Para Alinhamento Futuro

> **Nota**: Estas não são tarefas de implementação, mas decisões que podem afetar o escopo. Devem ser alinhadas antes ou durante a implementação.

- [ ] **Ícones**: SVG inline, Unicode emojis, ou biblioteca? (Atual: Unicode emojis nas specs)
- [ ] **Datas**: Formato fixo `DD/MM/YYYY` ou `Intl.DateTimeFormat` locale pt-BR? (Atual: Intl)
- [ ] **Direção vento**: Graus (112°) ou cardinal (ESE)? (Atual: graus)
- [ ] **Precipitação**: Mostrar valor em mm + probabilidade ou apenas probabilidade? (Atual: apenas probabilidade)
- [ ] **Cache**: sessionStorage para evitar requisições repetidas?
- [ ] **Debounce**: 300ms no input de busca?
- [ ] **Histórico**: Últimas cidades no localStorage?
- [ ] **Geolocalização**: Botão "Minha localização"?
- [ ] **Tema**: Apenas escuro ou light/dark?
- [ ] **Testes**: Configurar Vitest para unit tests?

---

## Ordem Sugerida de Execução

As tarefas devem ser executadas **sequencialmente** na ordem listada acima (Fase 1 → Fase 10), pois cada fase depende das anteriores. Dentro de cada fase, as tasks podem ser feitas em paralelo se não houver dependência direta.

**Dependências críticas**:

- Fase 2 (Types) → Fase 3, 4, 5, 6
- Fase 3 (Utils) → Fase 4, 5, 6
- Fase 4 (API) → Fase 5
- Fase 5 (Service) → Fase 8
- Fase 6 (UI Components) → Fase 8
- Fase 7 (CSS) → Fase 8 (integração visual)
- Fase 8 (Main) → Fase 9, 10

---

## Como Marcar Progresso

Use `[x]` para tarefas concluídas. Exemplo:

```markdown
- [x] Task 1.1: Inicializar projeto Vite + TypeScript
- [ ] Task 1.2: Configurar estrutura de pastas...
```

Atualize este arquivo conforme avança na implementação.
