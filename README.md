<p align="center">
  <a href="https://www.piloterr.com?utm_source=github&amp;utm_medium=referral&amp;utm_campaign=computrabajomx-scraper"><img src="images/banner.png" alt="Computrabajo Scraper API by Piloterr – scrape Computrabajo data as JSON" width="100%"></a>
</p>

# Computrabajo Scraper API

[![Discord](https://img.shields.io/badge/Discord-Join%20the%20community-5865F2?logo=discord&logoColor=white)](https://discord.gg/CFj3ph8aHU) [![Get API key](https://img.shields.io/badge/Piloterr-Get%20a%20free%20API%20key-111827)](https://app.piloterr.com/register?utm_source=github&utm_medium=referral&utm_campaign=computrabajomx-scraper) [![API docs](https://img.shields.io/badge/Docs-OpenAPI-0EA5E9)](https://app.piloterr.com/openapi) [![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

The **Piloterr Computrabajo Scraper API** lets you extract public data from Computrabajo as **clean, structured JSON** — no proxies, headless browsers or HTML parsing to maintain. Endpoints available in production:

- **Computrabajo Job API** — Get one job offer from Computrabajo Mexico by its URL: title, company, location, salary and full description, for recruiting or market analysis.
- **Computrabajo Search API** — Search job offers on Computrabajo Mexico by keyword or search URL and get title, company, location, salary and pagination for hiring research.

Use it for listing monitoring, price benchmarks, stock sourcing or market analytics on second-hand and vehicle marketplaces.

| Endpoint | Path | Credits | What you get |
|---|---|---|---|
| [Computrabajo Job API](#computrabajo-job-api) | `/v2/computrabajomx/job` | 100 | Get one job offer from Computrabajo Mexico by its URL |
| [Computrabajo Search API](#computrabajo-search-api) | `/v2/computrabajomx/search` | 100 | Search job offers on Computrabajo Mexico by keyword or search URL and get title, company, location, salary and pagination for hiring research. |

## Table of contents

- [How it works](#how-it-works)
- [Computrabajo Job API](#computrabajo-job-api)
- [Computrabajo Search API](#computrabajo-search-api)
- [Code examples in other languages](#code-examples-in-other-languages)
- [Practical use cases](#practical-use-cases)
- [Why Piloterr?](#why-piloterr)
- [FAQ](#faq)
- [Official SDKs](#official-sdks)
- [Related scrapers](#related-scrapers)
- [Support](#support)

## How it works

1. **Create a free Piloterr account** and copy your API key from the [dashboard](https://app.piloterr.com/register?utm_source=github&utm_medium=referral&utm_campaign=computrabajomx-scraper).
2. **Send a `GET` (or `POST`) request** to `https://api.piloterr.com/v2/...` with the header `x-api-key: YOUR_API_KEY`.
3. **Receive structured JSON** — Piloterr handles rendering, proxies, retries and parsing.

```bash
export PILOTERR_API_KEY="your-api-key"
pip install requests        # Python
# TypeScript: Node.js 18+ (native fetch), run with `npx tsx file.ts`
```

> Every endpoint accepts both `GET` (query string) and `POST` (JSON body with the same fields).

## Computrabajo Job API

Get one job offer from Computrabajo Mexico by its URL: title, company, location, salary and full description, for recruiting or market analysis.

`GET | POST https://api.piloterr.com/v2/computrabajomx/job` · **100 credits per request** · [Full reference](https://app.piloterr.com/openapi)

### Request parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `query` | string | ✅ | Full URL of an offer on mx.computrabajo.com, such as a url value returned by Computrabajo Search. |

### Python example

```python
import json
import os
import requests

response = requests.get(
    "https://api.piloterr.com/v2/computrabajomx/job",
    headers={"x-api-key": os.environ["PILOTERR_API_KEY"]},
    params={
        "query": "https://mx.computrabajo.com/ofertas-de-trabajo/oferta-de-trabajo-de-contador-desarrolladora-inmobiliaria-en-merida-26880D41CF32442461373E686DCF3405",
    },
    timeout=120,
)
response.raise_for_status()
data = response.json()

print(json.dumps(data, indent=2, ensure_ascii=False)[:2000])
```

### TypeScript example

```typescript
type ComputrabajoJob = {
  id?: string;
  url?: string;
  title?: string;
  salary?: number;
  company?: string;
  location?: string;
  description?: string;
  salary_display?: string;
};

const params = new URLSearchParams({
  "query": "https://mx.computrabajo.com/ofertas-de-trabajo/oferta-de-trabajo-de-contador-desarrolladora-inmobiliaria-en-merida-26880D41CF32442461373E686DCF3405",
});

const response = await fetch(`https://api.piloterr.com/v2/computrabajomx/job?${params}`, {
  headers: { "x-api-key": process.env.PILOTERR_API_KEY! },
});
if (!response.ok) throw new Error(`Piloterr error ${response.status}: ${await response.text()}`);

const data = (await response.json()) as ComputrabajoJob;

console.log(JSON.stringify(data, null, 2).slice(0, 2000));
```

<details>
<summary><b>POST variant</b></summary>

```http
POST https://api.piloterr.com/v2/computrabajomx/job
x-api-key: YOUR_API_KEY
Content-Type: application/json

{"query": "https://mx.computrabajo.com/ofertas-de-trabajo/oferta-de-trabajo-de-contador-desarrolladora-inmobiliaria-en-merida-26880D41CF32442461373E686DCF3405"}
```
</details>

### Output example

Example response from the API reference, abridged — real values depend on the page you scrape.

```json
{
  "id": "26880D41CF32442461373E686DCF3405",
  "url": "https://mx.computrabajo.com/ofertas-de-trabajo/oferta-de-trabajo-de-contador-desarrolladora-inmobiliaria-en-merida-26880D41CF32442461373E…",
  "title": "Contador - Desarrolladora Inmobiliaria",
  "salary": 12000,
  "company": "Importante empresa del sector",
  "location": "Mérida, Yucatán",
  "description": "Puesto: Contador(a) Auxiliar. C-Urbano Desarrollos es una desarrolladora inmobiliaria en Mérida con varios proyectos en marcha. Buscamos …",
  "salary_display": "$ 12,000.00 (Mensual)"
}
```

### Response fields

| Field | Type | Description |
|---|---|---|
| `id` | string | Offer identifier, taken from the end of the URL. |
| `url` | string | URL of the offer. |
| `title` | string | Job title. |
| `salary` | integer | Salary amount as a number, or null. |
| `company` | string | Employer name as shown on the offer. |
| `location` | string | City and state of the position. |
| `description` | string | Full text of the offer. |
| `salary_display` | string | Salary text as shown on the offer. |

## Computrabajo Search API

Search job offers on Computrabajo Mexico by keyword or search URL and get title, company, location, salary and pagination for hiring research.

`GET | POST https://api.piloterr.com/v2/computrabajomx/search` · **100 credits per request** · [Full reference](https://app.piloterr.com/openapi)

### Request parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `query` | string | ✅ | Job title or keyword, or a search URL of mx.computrabajo.com whose path starts with trabajo-de-. Up to 400 characters. |
| `page` | number | — | Page number, starting at 1. When left at 1, the p number of a search URL is used. |

### Python example

```python
import json
import os
import requests

response = requests.get(
    "https://api.piloterr.com/v2/computrabajomx/search",
    headers={"x-api-key": os.environ["PILOTERR_API_KEY"]},
    params={
        "query": "desarrollador",
    },
    timeout=120,
)
response.raise_for_status()
data = response.json()

print(json.dumps(data, indent=2, ensure_ascii=False)[:2000])
```

### TypeScript example

```typescript
type ComputrabajoSearch = {
  results?: {
    id?: string;
    url?: string;
    title?: string;
    salary?: number;
    company?: string;
    location?: string;
    posted_at?: string;
    salary_display?: string;
  }[];
  pagination?: {
    next?: string;
    page?: number;
    per_page?: number;
    total_pages?: number;
    total_results?: number;
  };
};

const params = new URLSearchParams({
  "query": "desarrollador",
});

const response = await fetch(`https://api.piloterr.com/v2/computrabajomx/search?${params}`, {
  headers: { "x-api-key": process.env.PILOTERR_API_KEY! },
});
if (!response.ok) throw new Error(`Piloterr error ${response.status}: ${await response.text()}`);

const data = (await response.json()) as ComputrabajoSearch;

console.log(JSON.stringify(data, null, 2).slice(0, 2000));
```

<details>
<summary><b>POST variant</b></summary>

```http
POST https://api.piloterr.com/v2/computrabajomx/search
x-api-key: YOUR_API_KEY
Content-Type: application/json

{"query": "desarrollador"}
```
</details>

### Output example

Example response from the API reference, abridged — real values depend on the page you scrape.

```json
{
  "results": [
    {
      "id": "1D052BBE5F3C956F61373E686DCF3405",
      "url": "https://mx.computrabajo.com/ofertas-de-trabajo/oferta-de-trabajo-de-soporte-tecnico-desarrollador-en-naucalpan-de-juarez-1D052BBE5F3C956F…",
      "title": "Soporte Técnico Desarrollador",
      "salary": 13000,
      "company": "Partners and Masters",
      "location": "Naucalpan de Juárez, Estado de México",
      "posted_at": "Hace 2 horas",
      "salary_display": "$ 13,000.00 (Mensual)"
    },
    {
      "id": "DBB36182E580980E61373E686DCF3405",
      "url": "https://mx.computrabajo.com/ofertas-de-trabajo/oferta-de-trabajo-de-senior-full-stack-net-developer-react-en-benito-juarez-DBB36182E58098…",
      "title": "Senior Full Stack .NET Developer",
      "salary": 30000,
      "company": "Grupo Euromundo",
      "location": "Benito Juárez, Ciudad de México DF",
      "posted_at": "Hace 2 horas",
      "salary_display": "$ 30,000.00 (Mensual)"
    }
  ],
  "pagination": {
    "next": "https://mx.computrabajo.com/trabajo-de-desarrollador?p=2",
    "page": 1,
    "per_page": 20,
    "total_pages": 80,
    "total_results": 1591
  }
}
```

### Response fields

| Field | Type | Description |
|---|---|---|
| `results[]` | object[] | Job offers of the page: id, title, url, company, location, posted_at, salary (number) and salary_display (text as shown). |
| `results[].id` | string |  |
| `results[].url` | string |  |
| `results[].title` | string |  |
| `results[].salary` | integer |  |
| `results[].company` | string |  |
| `results[].location` | string |  |
| `results[].posted_at` | string |  |
| `results[].salary_display` | string |  |
| `pagination` | object | page, per_page (offers on this page), total_results (count announced by the site), total_pages and next (URL of the following results page). |
| `pagination.next` | string |  |
| `pagination.page` | integer |  |
| `pagination.per_page` | integer |  |
| `pagination.total_pages` | integer |  |
| `pagination.total_results` | integer |  |

## Code examples in other languages

Ready-to-run examples live in the [`examples/`](examples) folder. Each one reads your key from the `PILOTERR_API_KEY` environment variable.

| Language | Job | Search |
|---|---|---|
| cURL (Bash) | [`job`](examples/curl/job.sh) | [`search`](examples/curl/search.sh) |
| PHP | [`job`](examples/php/job.php) | [`search`](examples/php/search.php) |
| C# | [`job`](examples/csharp/Job.cs) | [`search`](examples/csharp/Search.cs) |
| Go | [`job`](examples/go/job.go) | [`search`](examples/go/search.go) |
| Java | [`job`](examples/java/JobExample.java) | [`search`](examples/java/SearchExample.java) |
| Ruby | [`job`](examples/ruby/job.rb) | [`search`](examples/ruby/search.rb) |
| Node.js | [`job`](examples/nodejs/job.mjs) | [`search`](examples/nodejs/search.mjs) |

## Practical use cases

- **Listing monitoring** — Get alerted when new ads matching your criteria are published.
- **Price benchmarks** — Compute market prices per model, category or location.
- **Sourcing** — Find stock, vehicles, parts or equipment faster than manual browsing.
- **Market analytics** — Measure supply, turnover and pricing trends over time.
- **Data products** — Feed valuation models and dashboards with structured listings.

## Why Piloterr?

- **No infrastructure** — no proxies, headless browsers or CAPTCHA solving to run yourself.
- **Structured JSON** — stable, documented fields instead of brittle HTML selectors.
- **Pay per request** — transparent credit cost per endpoint, failed requests are retried for you.
- **One API key, hundreds of sources** — Computrabajo plus many other e-commerce, search and company data endpoints in the [Piloterr library](https://www.piloterr.com/library?utm_source=github&utm_medium=referral&utm_campaign=computrabajomx-scraper).
- **Any language** — plain HTTPS + JSON, with examples for Python, TypeScript, cURL, PHP, C#, Go, Java, Ruby and Node.js.
- **Run it over a list** — [Piloterr Dataflow](https://github.com/piloterr/dataflow) calls this API for every row of a CSV or a list, once or on a schedule, and returns the results as a file, an alert or a webhook.

## FAQ

### Is it legal to scrape Computrabajo?

Collecting publicly available data is generally allowed in many jurisdictions, but rules depend on your country, the data you collect and how you use it. Avoid personal data unless you have a lawful basis, respect the website's terms where they apply, and get legal advice for your specific use case. This is not legal advice.

### Do I need proxies or a headless browser?

No. Piloterr handles rendering, proxy rotation and retries on its side. You only send an HTTPS request with your `x-api-key` header and receive JSON.

### How much does a request cost?

Credits per call: `/v2/computrabajomx/job` **100**, `/v2/computrabajomx/search` **100**. See the [Piloterr website](https://www.piloterr.com?utm_source=github&utm_medium=referral&utm_campaign=computrabajomx-scraper) for plans.

### What data does the Computrabajo API return?

Each endpoint returns structured JSON: **Computrabajo Job** — `id`, `url`, `title`, `salary`, `company`, `location`; **Computrabajo Search** — `results[]`, `results[].id`, `results[].url`, `results[].title`, `results[].salary`, `results[].company`.

### How do I paginate Computrabajo results?

Use the `page` parameter and keep requesting while the response indicates more results.

### Which languages are supported?

Any language that can make an HTTP request. This README shows Python and TypeScript; the [`examples/`](examples) folder contains cURL, PHP, C#, Go, Java, Ruby and Node.js.

## Official SDKs

Use Piloterr from your own language with a typed client:

| SDK | Package | Install |
| --- | --- | --- |
| Node.js | [`@piloterr/sdk`](https://www.npmjs.com/package/@piloterr/sdk) | `npm install @piloterr/sdk` |
| Python | [`piloterr`](https://pypi.org/project/piloterr/) | `pip install piloterr` |
| Go | [`piloterr-go`](https://pkg.go.dev/github.com/piloterr/piloterr-go) | `go get github.com/piloterr/piloterr-go` |
| .NET | [`Piloterr`](https://www.nuget.org/packages/Piloterr) | `dotnet add package Piloterr` |
| Ruby | [`piloterr`](https://rubygems.org/gems/piloterr) | `gem install piloterr` |
| PHP | [`piloterr/sdk`](https://packagist.org/packages/piloterr/sdk) | `composer require piloterr/sdk` |
| Java | [`piloterr-java`](https://github.com/piloterr/piloterr-java) | build from source, see its README |
| CLI | [`@piloterr/cli`](https://www.npmjs.com/package/@piloterr/cli) | `npm install -g @piloterr/cli` |
| MCP server | [`@piloterr/mcp`](https://www.npmjs.com/package/@piloterr/mcp) | `npx -y @piloterr/mcp` |

## Related scrapers

- [Agriaffaires Scraper API](https://github.com/piloterr/agriaffaires-scraper)
- [AllKeyShop Scraper API](https://github.com/piloterr/allkeyshop-scraper)
- [Amber Scraper API](https://github.com/piloterr/amberstudent-scraper)
- [Aqar Scraper API](https://github.com/piloterr/aqar-scraper)
- [Arabam Scraper API](https://github.com/piloterr/arabam-scraper)
- [Artnet Scraper API](https://github.com/piloterr/artnet-scraper)
- [All Piloterr scrapers on GitHub](https://github.com/piloterr)

## Support

- 💬 Join the [Piloterr Discord](https://discord.gg/CFj3ph8aHU) to ask questions and share what you build.
- 📚 Browse the [API reference (OpenAPI)](https://app.piloterr.com/openapi) and the [Piloterr library](https://www.piloterr.com/library?utm_source=github&utm_medium=referral&utm_campaign=computrabajomx-scraper).
- 🔑 [Get your API key](https://app.piloterr.com/register?utm_source=github&utm_medium=referral&utm_campaign=computrabajomx-scraper).

---

<p align="center">
  <a href="https://www.piloterr.com?utm_source=github&amp;utm_medium=referral&amp;utm_campaign=computrabajomx-scraper">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="images/logo-dark.svg">
      <img src="images/logo.svg" alt="Piloterr" height="32">
    </picture>
  </a>
  <br>
  <sub>Built by <a href="https://www.piloterr.com?utm_source=github&amp;utm_medium=referral&amp;utm_campaign=computrabajomx-scraper">Piloterr</a> — web scraping APIs for e-commerce, search, real estate and more, one API key.</sub>
</p>

<sub>Computrabajo is a trademark of its respective owner. This repository is not affiliated with or endorsed by Computrabajo. Examples are released under the MIT license.</sub>
