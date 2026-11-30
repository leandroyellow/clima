# Projeto: Clima

Este projeto vai pegar a cidade e baseado nisso, consultar o clima daquela região, exibindo as principais informações de clima, temperatura, humidade e etc.

### Aspectos Técnico

O projeto vai ser feito em vite + vanilla + typescript

### Informações da API que será usada no projeto:
Ele vai usar a API Openmeteo, com os seguintes endpoints:

#### Para pegar a latitude, longitude e timezone, baseado no nome da cidade:
https://open-meteo.com/en/docs/geocoding-api?language=pt&countryCode=BR&name={NOME_DA_CIDADE}&count=1

Exemplo de resposta
{
"results": [
{
"id": 3449319,
"name": "São Carlos",
"latitude": -22.0175,
"longitude": -47.89083,
"elevation": 838,
"feature_code": "PPL",
"country_code": "BR",
"admin1_id": 3448433,
"admin2_id": 6322569,
"timezone": "America/Sao_Paulo",
"population": 266427,
"country_id": 3469034,
"country": "Brasil",
"admin1": "São Paulo",
"admin2": "São Carlos"
}
],
"generationtime_ms": 0.12779236
}

Infomações que precisamos:
- name
- latitude
- longitude
- country_code
- timezone

{NOME_DA_CIDADE} = Nome da cidade que o usuário digitou

#### Para pegar as informações de clima:

https://api.open-meteo.com/v1/forecast?latitude={LATITUDE}&longitude={LONGITUDE}&hourly=temperature_2m&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation_probability,precipitation,wind_speed_10m,wind_direction_10m,weather_code&timezone={TIMEZONE}

{LATITUDE} = Latitude
{LONGITUDE} = Longitude
{TIMEZONE} = Timezone

exemplo de resposta:
{
"latitude": -22.038664,
"longitude": -47.919678,
"generationtime_ms": 0.19729137420654297,
"utc_offset_seconds": -10800,
"timezone": "America/Sao_Paulo",
"timezone_abbreviation": "GMT-3",
"elevation": 838,
"current_units": {
"time": "iso8601",
"interval": "seconds",
"temperature_2m": "°C",
"relative_humidity_2m": "%",
"apparent_temperature": "°C",
"is_day": "",
"precipitation_probability": "%",
"precipitation": "mm",
"wind_speed_10m": "km/h",
"wind_direction_10m": "°",
"weather_code": "wmo code"
},
"current": {
"time": "2026-11-28T23:45",
"interval": 900,
"temperature_2m": 20,
"relative_humidity_2m": 97,
"apparent_temperature": 22,
"is_day": 0,
"precipitation_probability": 84,
"precipitation": 0,
"wind_speed_10m": 10.7,
"wind_direction_10m": 112,
"weather_code": 0
},
"hourly_units": {
"time": "iso8601",
"temperature_2m": "°C"
},
"hourly": {
"time": [
"2026-11-28T00:00",
"2026-11-28T01:00",
"2026-11-28T02:00",
"2026-11-28T03:00",
"2026-11-28T04:00",
"2026-11-28T05:00",
"2026-11-28T06:00",
"2026-11-28T07:00",
"2026-11-28T08:00",
"2026-11-28T09:00",
"2026-11-28T10:00",
"2026-11-28T11:00",
"2026-11-28T12:00",
"2026-11-28T13:00",
"2026-11-28T14:00",
"2026-11-28T15:00",
"2026-11-28T16:00",
"2026-11-28T17:00",
"2026-11-28T18:00",
"2026-11-28T19:00",
"2026-11-28T20:00",
"2026-11-28T21:00",
"2026-11-28T22:00",
"2026-11-28T23:00",
"2026-11-29T00:00",
"2026-11-29T01:00",
"2026-11-29T02:00",
"2026-11-29T03:00",
"2026-11-29T04:00",
"2026-11-29T05:00",
"2026-11-29T06:00",
"2026-11-29T07:00",
"2026-11-29T08:00",
"2026-11-29T09:00",
"2026-11-29T10:00",
"2026-11-29T11:00",
"2026-11-29T12:00",
"2026-11-29T13:00",
"2026-11-29T14:00",
"2026-11-29T15:00",
"2026-11-29T16:00",
"2026-11-29T17:00",
"2026-11-29T18:00",
"2026-11-29T19:00",
"2026-11-29T20:00",
"2026-11-29T21:00",
"2026-11-29T22:00",
"2026-11-29T23:00",
"2026-11-30T00:00",
"2026-11-30T01:00",
"2026-11-30T02:00",
"2026-11-30T03:00",
"2026-11-30T04:00",
"2026-11-30T05:00",
"2026-11-30T06:00",
"2026-11-30T07:00",
"2026-11-30T08:00",
"2026-11-30T09:00",
"2026-11-30T10:00",
"2026-11-30T11:00",
"2026-11-30T12:00",
"2026-11-30T13:00",
"2026-11-30T14:00",
"2026-11-30T15:00",
"2026-11-30T16:00",
"2026-11-30T17:00",
"2026-11-30T18:00",
"2026-11-30T19:00",
"2026-11-30T20:00",
"2026-11-30T21:00",
"2026-11-30T22:00",
"2026-11-30T23:00",
"2026-12-01T00:00",
"2026-12-01T01:00",
"2026-12-01T02:00",
"2026-12-01T03:00",
"2026-12-01T04:00",
"2026-12-01T05:00",
"2026-12-01T06:00",
"2026-12-01T07:00",
"2026-12-01T08:00",
"2026-12-01T09:00",
"2026-12-01T10:00",
"2026-12-01T11:00",
"2026-12-01T12:00",
"2026-12-01T13:00",
"2026-12-01T14:00",
"2026-12-01T15:00",
"2026-12-01T16:00",
"2026-12-01T17:00",
"2026-12-01T18:00",
"2026-12-01T19:00",
"2026-12-01T20:00",
"2026-12-01T21:00",
"2026-12-01T22:00",
"2026-12-01T23:00",
"2026-12-02T00:00",
"2026-12-02T01:00",
"2026-12-02T02:00",
"2026-12-02T03:00",
"2026-12-02T04:00",
"2026-12-02T05:00",
"2026-12-02T06:00",
"2026-12-02T07:00",
"2026-12-02T08:00",
"2026-12-02T09:00",
"2026-12-02T10:00",
"2026-12-02T11:00",
"2026-12-02T12:00",
"2026-12-02T13:00",
"2026-12-02T14:00",
"2026-12-02T15:00",
"2026-12-02T16:00",
"2026-12-02T17:00",
"2026-12-02T18:00",
"2026-12-02T19:00",
"2026-12-02T20:00",
"2026-12-02T21:00",
"2026-12-02T22:00",
"2026-12-02T23:00",
"2026-12-03T00:00",
"2026-12-03T01:00",
"2026-12-03T02:00",
"2026-12-03T03:00",
"2026-12-03T04:00",
"2026-12-03T05:00",
"2026-12-03T06:00",
"2026-12-03T07:00",
"2026-12-03T08:00",
"2026-12-03T09:00",
"2026-12-03T10:00",
"2026-12-03T11:00",
"2026-12-03T12:00",
"2026-12-03T13:00",
"2026-12-03T14:00",
"2026-12-03T15:00",
"2026-12-03T16:00",
"2026-12-03T17:00",
"2026-12-03T18:00",
"2026-12-03T19:00",
"2026-12-03T20:00",
"2026-12-03T21:00",
"2026-12-03T22:00",
"2026-12-03T23:00",
"2026-12-04T00:00",
"2026-12-04T01:00",
"2026-12-04T02:00",
"2026-12-04T03:00",
"2026-12-04T04:00",
"2026-12-04T05:00",
"2026-12-04T06:00",
"2026-12-04T07:00",
"2026-12-04T08:00",
"2026-12-04T09:00",
"2026-12-04T10:00",
"2026-12-04T11:00",
"2026-12-04T12:00",
"2026-12-04T13:00",
"2026-12-04T14:00",
"2026-12-04T15:00",
"2026-12-04T16:00",
"2026-12-04T17:00",
"2026-12-04T18:00",
"2026-12-04T19:00",
"2026-12-04T20:00",
"2026-12-04T21:00",
"2026-12-04T22:00",
"2026-12-04T23:00"
],
"temperature_2m": [
21,
20.4,
20.1,
20.1,
19.9,
19.9,
20.2,
21.6,
23.1,
23.1,
23.3,
23,
22.5,
22.8,
22.6,
25.8,
23.3,
22.7,
21.4,
20.8,
20.7,
20.4,
20.1,
20,
19.9,
19.8,
19.6,
19.6,
19.7,
19.6,
19.9,
21.2,
22.9,
23.8,
22.8,
24.8,
26.3,
22.9,
24.9,
24.9,
22.2,
22.8,
22.1,
21.4,
20.8,
20.3,
20.2,
20.2,
20.1,
19.9,
19.9,
19.9,
19.9,
20.1,
20.4,
21.6,
23.5,
25.1,
26.5,
27.5,
28.2,
28.1,
23.4,
23.9,
22.8,
22.2,
22.1,
21.6,
21.2,
20.4,
20.2,
20.3,
20.2,
20.3,
20.1,
20,
20.1,
20,
20.4,
21.9,
23.7,
25.5,
26.9,
27.8,
28.2,
27.8,
23.5,
24.7,
23.9,
24.5,
22.9,
22.1,
21.9,
21.9,
21.9,
21.7,
21.5,
21.4,
21.3,
21.3,
21.2,
21.2,
21.2,
23,
24.4,
25,
25.9,
26.6,
26.9,
26.6,
25.9,
25,
23.7,
22.3,
21.2,
20.8,
20.8,
20.8,
20.7,
20.7,
20.7,
20.5,
20.4,
20.2,
20.1,
19.9,
20.1,
20.7,
21.6,
22.4,
23,
23.5,
24.2,
25.2,
26.3,
26.7,
25.6,
23.8,
22.3,
21.4,
20.8,
20.2,
19.5,
18.7,
18.1,
17.6,
17.3,
17.1,
16.8,
16.6,
16.9,
18.4,
20.5,
22.3,
23.4,
24.3,
25,
25.8,
26.4,
26.9,
25.7,
24.9,
23.8,
22.7,
21.6,
20.9,
20.5,
20.2
]
}
}

informações que precisamor da resposta
Na resposta eu tenho 2 itens:
- current_units tem as unidades de medida das propriedades
- current tem os valores das propriedades

Propriedades obrigatórias:
- temperature_2m
- relative_humidity_2m
- apparent_temperature
- is_day
- precipitation_probability
- wind_speed_10m
- wind_direction_10m



#### Informação importante:
Teremos um arquivo com as funções do OpenMeteo, para que o projeto não faça requisição diretaa API mas sim use as funções desse arquivo.

Fluxo de pesquisa para receber o nome da cidade e pegar as informações de clima:
- o usuário digita o nome da cidade
- o projeto pega o nome usa o openmeteo para pegar a latitude, longitude e timezone dessa cidade
- Ao pegar latitude, longitude e timezone, o projeto usa essas informações para fazer a requisição e pegar as informações do clima dessa localização.
- Caso não ache as informações da cidade, se comportar como se não tivesse achado nada.
- Caso ache as informações da cidade mas não as de clima, se comportar como se não tivesse achado nada.

A busca envolve as 2 requisições (buscar latitude/longitude/timezone + buscar clima), mas para o usuário é uma só, com loading.

As funções do OpenMeteo devem verificar se os parâmetros vieram, caso contrário, age como se não tivesse vindo.

### Aspectos visuais (design e ux)

Tem que ter empy state.

Teremos uma áreo superior centralizada que tem apenas o campo de busca da cidade

O projeto terá um sidebar na esquerda com as seguintes informações
- temperatura
- Nome da cidade, código do país
- Dia atual
- Se é dia ou noite (baseado no is_day)
- Weather Code

Na área principal:
- humidade relativa
- temperatura aparente
- probabilidade de precipitação
- velocidade/direção do vento

Design geral:
- o projeto terá o fundo cinza escuro 
- a parte superior não terá background, mas tanto sidebar quanto a área principal ficarão dentro de uma div com borda bem aredondada, fundo branco gelo, centralizado e largura máxima de 800px.

Informações de interpretação sobre o weather code:
{
	"0": "Clear sky",
	"1": "Mainly clear",
	"2": "Partly cloudy",
	"3": "Overcast",
	"45": "Fog",
	"48": "Depositing rime fog",
	"51": "Light drizzle",
	"53": "Moderate drizzle",
	"55": "Dense drizzle",
	"56": "Light freezing drizzle",
	"57": "Dense freezing drizzle",
	"61": "Slight rain",
	"63": "Moderate rain",
	"65": "Heavy rain",
	"66": "Light freezing rain",
	"67": "Heavy freezing rain",
	"71": "Slight snowfall",
	"73": "Moderate snowfall",
	"75": "Heavy snowfall",
	"77": "Snow grains",
	"80": "Slight rain showers",
	"81": "Moderate rain showers",
	"82": "Violent rain showers",
	"85": "Slight snow showers",
	"86": "Heavy snow showers",
	"95": "Thunderstorm",
	"96": "Thunderstorm with slight hail",
	"97": "Heavy thunderstorm",
	"99": "Thunderstorm with heavy hail"
}

