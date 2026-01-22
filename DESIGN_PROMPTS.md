# US Cities Ranking Design Prompts

Development log documenting prompts and design decisions.

## Initial Setup - 2026-01-22

**Prompt**: Create a website at cities.nickwinter.net that ranks all major US cities by multiple factors including homeless percentage of population. Include 3-4 relevant ranking factors (e.g., population, cost of living, homeless percentage, etc.). Display results in an interactive table or dashboard.

**Design Decisions**:

1. **Ranking Factors Selected** (4 factors):
   - **Population**: City size from US Census Bureau 2024 estimates
   - **Homeless Per Capita**: Per 10,000 residents from HUD 2024 Point-in-Time Count
   - **Cost of Living Index**: Relative to US average (100) from C2ER/Numbeo
   - **Median Household Income**: From US Census Bureau ACS 2024

2. **Technology Stack**:
   - SvelteKit 5 with TypeScript (fast, modern framework)
   - Tailwind CSS v4 for styling
   - Vercel for deployment
   - Static data (no database needed - data is relatively static)

3. **Data Sources**:
   - HUD 2024 Annual Homelessness Assessment Report (AHAR)
   - US Census Bureau population estimates (2024)
   - Council for Community and Economic Research (C2ER) cost of living index
   - Census Bureau American Community Survey (ACS) for income data

4. **UI Features**:
   - Interactive sortable table with all 4 ranking factors
   - Click column headers to sort ascending/descending
   - Color-coded indicators for homeless rates
   - Responsive design for mobile/desktop

5. **Top 40 Cities**: Selected the 40 largest US cities by population to provide comprehensive coverage while keeping data manageable.

**Changes**:
- Initialized SvelteKit project with Vercel adapter
- Added Tailwind CSS v4 with PostCSS
- Created city data file with 40 major US cities
- Built interactive ranking dashboard
- Deployed to cities.nickwinter.net
