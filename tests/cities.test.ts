import { describe, it, expect } from 'vitest';
import { cities, formatNumber, formatCurrency, formatPerCapita } from '../src/lib/data/cities';

describe('US Cities Ranking', () => {
	it('should have city data', () => {
		expect(cities.length).toBeGreaterThan(0);
	});

	it('should have 40 cities', () => {
		expect(cities.length).toBe(40);
	});

	it('should have required fields for each city', () => {
		cities.forEach((city) => {
			expect(city.name).toBeDefined();
			expect(city.state).toBeDefined();
			expect(city.population).toBeGreaterThan(0);
			expect(city.homeless).toBeGreaterThanOrEqual(0);
			expect(city.homelessPerCapita).toBeGreaterThanOrEqual(0);
			expect(city.costOfLivingIndex).toBeGreaterThan(0);
			expect(city.medianIncome).toBeGreaterThan(0);
		});
	});

	it('should format numbers correctly', () => {
		expect(formatNumber(1000000)).toBe('1,000,000');
		expect(formatNumber(123)).toBe('123');
	});

	it('should format currency correctly', () => {
		expect(formatCurrency(50000)).toBe('$50,000');
		expect(formatCurrency(123456)).toBe('$123,456');
	});

	it('should format per capita correctly', () => {
		expect(formatPerCapita(123.456)).toBe('123.5');
		expect(formatPerCapita(10.0)).toBe('10.0');
	});

	it('should have New York as the largest city', () => {
		const sortedByPopulation = [...cities].sort((a, b) => b.population - a.population);
		expect(sortedByPopulation[0].name).toBe('New York City');
	});

	it('should have homeless per capita calculated correctly', () => {
		cities.forEach((city) => {
			const calculatedPerCapita = (city.homeless / city.population) * 10000;
			// Allow small floating point differences
			expect(Math.abs(city.homelessPerCapita - calculatedPerCapita)).toBeLessThan(1);
		});
	});
});
