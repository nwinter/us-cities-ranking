# US Cities Ranking

An interactive dashboard ranking 40 major US cities by homeless rates, cost of living, population, and median household income.

**Live Site**: https://cities.nickwinter.net

## Features

- **Interactive Table**: Click any column header to sort ascending/descending
- **Color-Coded Indicators**: Visual highlights for homeless rates and cost of living
- **Responsive Design**: Works on mobile and desktop
- **4 Ranking Factors**:
  - Population (Census 2024)
  - Homeless per 10,000 residents (HUD 2024)
  - Cost of Living Index (vs US average = 100)
  - Median Household Income (Census ACS 2024)

## Data Sources

- **Homeless Data**: HUD 2024 Annual Homelessness Assessment Report (AHAR), Point-in-Time Count
- **Population**: US Census Bureau 2024 estimates
- **Cost of Living**: Council for Community and Economic Research (C2ER) / Numbeo
- **Median Income**: Census Bureau American Community Survey (ACS) 2024

## Key Findings

- **Highest Homeless Per Capita**: Boston (312.9), Seattle (218.7), Los Angeles (197.0), Honolulu (190.2)
- **Lowest Homeless Per Capita**: Houston (14.0), Jacksonville (16.7), Louisville (18.2), San Antonio (20.5)
- **Correlation**: West Coast cities show strong correlation between high cost of living and high homeless rates

## Development

```bash
npm install
npm run dev      # Start dev server on port 3333
npm test         # Run tests
npm run build    # Production build
npm run check    # TypeScript check
```

## Tech Stack

- SvelteKit 5 with TypeScript
- Tailwind CSS v4
- Vitest for testing
- Vercel for deployment

## License

MIT
