<script lang="ts">
	import { cities, formatNumber, formatCurrency, formatPerCapita, type City } from '$lib/data/cities';

	type SortKey = keyof City;
	type SortDirection = 'asc' | 'desc';

	let sortKey = $state<SortKey>('homelessPerCapita');
	let sortDirection = $state<SortDirection>('desc');

	const sortedCities = $derived(() => {
		return [...cities].sort((a, b) => {
			const aVal = a[sortKey];
			const bVal = b[sortKey];

			if (typeof aVal === 'string' && typeof bVal === 'string') {
				return sortDirection === 'asc'
					? aVal.localeCompare(bVal)
					: bVal.localeCompare(aVal);
			}

			if (typeof aVal === 'number' && typeof bVal === 'number') {
				return sortDirection === 'asc' ? aVal - bVal : bVal - aVal;
			}

			return 0;
		});
	});

	function handleSort(key: SortKey) {
		if (sortKey === key) {
			sortDirection = sortDirection === 'asc' ? 'desc' : 'asc';
		} else {
			sortKey = key;
			sortDirection = key === 'name' || key === 'state' ? 'asc' : 'desc';
		}
	}

	function getSortIcon(key: SortKey): string {
		if (sortKey !== key) return '';
		return sortDirection === 'asc' ? ' ▲' : ' ▼';
	}

	function getHomelessColor(perCapita: number): string {
		if (perCapita >= 150) return 'text-red-600 font-semibold';
		if (perCapita >= 100) return 'text-orange-600 font-semibold';
		if (perCapita >= 50) return 'text-yellow-600';
		return 'text-green-600';
	}

	function getCostColor(index: number): string {
		if (index >= 150) return 'text-red-600 font-semibold';
		if (index >= 120) return 'text-orange-600';
		if (index >= 100) return 'text-yellow-600';
		return 'text-green-600';
	}
</script>

<svelte:head>
	<title>US Cities Ranking - Homeless Rates, Cost of Living & More</title>
	<meta name="description" content="Interactive ranking of 40 major US cities by homeless per capita, cost of living, population, and median income. Data from HUD 2024 and Census Bureau." />
</svelte:head>

<div class="min-h-screen bg-gray-50">
	<header class="bg-slate-800 text-white py-8 px-4">
		<div class="max-w-7xl mx-auto">
			<h1 class="text-3xl md:text-4xl font-bold mb-2">US Cities Ranking</h1>
			<p class="text-slate-300 text-lg">
				Compare 40 major US cities by homeless rates, cost of living, population & income
			</p>
		</div>
	</header>

	<main class="max-w-7xl mx-auto px-4 py-8">
		<section class="mb-8">
			<div class="bg-white rounded-lg shadow-md p-6">
				<h2 class="text-xl font-semibold mb-4">About This Data</h2>
				<div class="grid md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
					<div class="bg-slate-50 rounded p-3">
						<h3 class="font-medium text-slate-700">Population</h3>
						<p class="text-slate-600">US Census Bureau 2024 estimates</p>
					</div>
					<div class="bg-slate-50 rounded p-3">
						<h3 class="font-medium text-slate-700">Homeless Per 10K</h3>
						<p class="text-slate-600">HUD 2024 Point-in-Time Count</p>
					</div>
					<div class="bg-slate-50 rounded p-3">
						<h3 class="font-medium text-slate-700">Cost of Living</h3>
						<p class="text-slate-600">Index vs US average (100)</p>
					</div>
					<div class="bg-slate-50 rounded p-3">
						<h3 class="font-medium text-slate-700">Median Income</h3>
						<p class="text-slate-600">Census ACS 2024 household income</p>
					</div>
				</div>
			</div>
		</section>

		<section class="bg-white rounded-lg shadow-md overflow-hidden">
			<div class="p-4 border-b bg-slate-50">
				<p class="text-sm text-slate-600">
					Click any column header to sort. Currently sorted by <strong>{sortKey}</strong> ({sortDirection === 'asc' ? 'ascending' : 'descending'}).
				</p>
			</div>

			<div class="overflow-x-auto">
				<table class="w-full">
					<thead class="bg-slate-100">
						<tr>
							<th
								class="px-4 py-3 text-left text-sm font-semibold text-slate-700 cursor-pointer hover:bg-slate-200 transition-colors"
								onclick={() => handleSort('name')}
							>
								City{getSortIcon('name')}
							</th>
							<th
								class="px-4 py-3 text-left text-sm font-semibold text-slate-700 cursor-pointer hover:bg-slate-200 transition-colors"
								onclick={() => handleSort('state')}
							>
								State{getSortIcon('state')}
							</th>
							<th
								class="px-4 py-3 text-right text-sm font-semibold text-slate-700 cursor-pointer hover:bg-slate-200 transition-colors"
								onclick={() => handleSort('population')}
							>
								Population{getSortIcon('population')}
							</th>
							<th
								class="px-4 py-3 text-right text-sm font-semibold text-slate-700 cursor-pointer hover:bg-slate-200 transition-colors"
								onclick={() => handleSort('homeless')}
							>
								Homeless{getSortIcon('homeless')}
							</th>
							<th
								class="px-4 py-3 text-right text-sm font-semibold text-slate-700 cursor-pointer hover:bg-slate-200 transition-colors"
								onclick={() => handleSort('homelessPerCapita')}
							>
								Per 10K{getSortIcon('homelessPerCapita')}
							</th>
							<th
								class="px-4 py-3 text-right text-sm font-semibold text-slate-700 cursor-pointer hover:bg-slate-200 transition-colors"
								onclick={() => handleSort('costOfLivingIndex')}
							>
								COL Index{getSortIcon('costOfLivingIndex')}
							</th>
							<th
								class="px-4 py-3 text-right text-sm font-semibold text-slate-700 cursor-pointer hover:bg-slate-200 transition-colors"
								onclick={() => handleSort('medianIncome')}
							>
								Med. Income{getSortIcon('medianIncome')}
							</th>
						</tr>
					</thead>
					<tbody class="divide-y divide-slate-200">
						{#each sortedCities() as city, i}
							<tr class="hover:bg-slate-50 transition-colors {i % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}">
								<td class="px-4 py-3 text-sm font-medium text-slate-900">{city.name}</td>
								<td class="px-4 py-3 text-sm text-slate-600">{city.state}</td>
								<td class="px-4 py-3 text-sm text-slate-600 text-right tabular-nums">{formatNumber(city.population)}</td>
								<td class="px-4 py-3 text-sm text-slate-600 text-right tabular-nums">{formatNumber(city.homeless)}</td>
								<td class="px-4 py-3 text-sm text-right tabular-nums {getHomelessColor(city.homelessPerCapita)}">{formatPerCapita(city.homelessPerCapita)}</td>
								<td class="px-4 py-3 text-sm text-right tabular-nums {getCostColor(city.costOfLivingIndex)}">{city.costOfLivingIndex.toFixed(1)}</td>
								<td class="px-4 py-3 text-sm text-slate-600 text-right tabular-nums">{formatCurrency(city.medianIncome)}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</section>

		<section class="mt-8 bg-white rounded-lg shadow-md p-6">
			<h2 class="text-xl font-semibold mb-4">Key Findings</h2>
			<div class="space-y-4 text-slate-700">
				<div>
					<h3 class="font-medium text-slate-800">Highest Homeless Per Capita</h3>
					<p>Boston (312.9), Seattle (218.7), Los Angeles (197.0), and Honolulu (190.2) have the highest homeless rates per 10,000 residents.</p>
				</div>
				<div>
					<h3 class="font-medium text-slate-800">Lowest Homeless Per Capita</h3>
					<p>Houston (14.0), Jacksonville (16.7), Louisville (18.2), and San Antonio (20.5) have the lowest homeless rates among major cities.</p>
				</div>
				<div>
					<h3 class="font-medium text-slate-800">Cost vs Homelessness</h3>
					<p>West Coast cities show a strong correlation between high cost of living and high homeless rates. California cities dominate both metrics.</p>
				</div>
			</div>
		</section>

		<section class="mt-8 bg-white rounded-lg shadow-md p-6">
			<h2 class="text-xl font-semibold mb-4">Color Legend</h2>
			<div class="grid md:grid-cols-2 gap-6">
				<div>
					<h3 class="font-medium text-slate-700 mb-2">Homeless Per 10K Residents</h3>
					<ul class="space-y-1 text-sm">
						<li><span class="text-red-600 font-semibold">Red</span>: 150+ (severe)</li>
						<li><span class="text-orange-600 font-semibold">Orange</span>: 100-149 (high)</li>
						<li><span class="text-yellow-600">Yellow</span>: 50-99 (moderate)</li>
						<li><span class="text-green-600">Green</span>: Below 50 (low)</li>
					</ul>
				</div>
				<div>
					<h3 class="font-medium text-slate-700 mb-2">Cost of Living Index</h3>
					<ul class="space-y-1 text-sm">
						<li><span class="text-red-600 font-semibold">Red</span>: 150+ (very expensive)</li>
						<li><span class="text-orange-600">Orange</span>: 120-149 (expensive)</li>
						<li><span class="text-yellow-600">Yellow</span>: 100-119 (above average)</li>
						<li><span class="text-green-600">Green</span>: Below 100 (affordable)</li>
					</ul>
				</div>
			</div>
		</section>

		<footer class="mt-8 text-center text-sm text-slate-500">
			<p>Data sources: HUD 2024 Annual Homelessness Assessment Report, US Census Bureau 2024, C2ER Cost of Living Index</p>
			<p class="mt-2">Built with SvelteKit &amp; Tailwind CSS</p>
		</footer>
	</main>
</div>
