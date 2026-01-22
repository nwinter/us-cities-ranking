// US Cities Ranking Data
// Sources:
// - Population: US Census Bureau 2024 estimates
// - Homeless: HUD 2024 Point-in-Time Count, CoC reports
// - Cost of Living: C2ER/Numbeo Cost of Living Index (US average = 100)
// - Median Household Income: US Census Bureau ACS 2024

export interface City {
	rank: number;
	name: string;
	state: string;
	population: number;
	homeless: number;
	homelessPerCapita: number; // per 10,000 residents
	costOfLivingIndex: number; // US average = 100
	medianIncome: number;
}

// Data compiled from 2024 HUD reports, Census Bureau, and cost of living indexes
export const cities: City[] = [
	{
		rank: 1,
		name: 'New York City',
		state: 'NY',
		population: 8336817,
		homeless: 140134,
		homelessPerCapita: 168.1,
		costOfLivingIndex: 187.2,
		medianIncome: 74694
	},
	{
		rank: 2,
		name: 'Los Angeles',
		state: 'CA',
		population: 3822238,
		homeless: 75312,
		homelessPerCapita: 197.0,
		costOfLivingIndex: 166.2,
		medianIncome: 69778
	},
	{
		rank: 3,
		name: 'Chicago',
		state: 'IL',
		population: 2665039,
		homeless: 18836,
		homelessPerCapita: 70.7,
		costOfLivingIndex: 105.4,
		medianIncome: 65781
	},
	{
		rank: 4,
		name: 'Houston',
		state: 'TX',
		population: 2314157,
		homeless: 3246,
		homelessPerCapita: 14.0,
		costOfLivingIndex: 93.3,
		medianIncome: 59057
	},
	{
		rank: 5,
		name: 'Phoenix',
		state: 'AZ',
		population: 1650070,
		homeless: 9481,
		homelessPerCapita: 57.5,
		costOfLivingIndex: 103.4,
		medianIncome: 65091
	},
	{
		rank: 6,
		name: 'Philadelphia',
		state: 'PA',
		population: 1550542,
		homeless: 5715,
		homelessPerCapita: 36.9,
		costOfLivingIndex: 101.8,
		medianIncome: 52649
	},
	{
		rank: 7,
		name: 'San Antonio',
		state: 'TX',
		population: 1495295,
		homeless: 3066,
		homelessPerCapita: 20.5,
		costOfLivingIndex: 89.6,
		medianIncome: 55084
	},
	{
		rank: 8,
		name: 'San Diego',
		state: 'CA',
		population: 1388320,
		homeless: 10605,
		homelessPerCapita: 76.4,
		costOfLivingIndex: 160.1,
		medianIncome: 89457
	},
	{
		rank: 9,
		name: 'Dallas',
		state: 'TX',
		population: 1302868,
		homeless: 4409,
		homelessPerCapita: 33.8,
		costOfLivingIndex: 101.6,
		medianIncome: 59107
	},
	{
		rank: 10,
		name: 'Austin',
		state: 'TX',
		population: 1018949,
		homeless: 2235,
		homelessPerCapita: 21.9,
		costOfLivingIndex: 110.3,
		medianIncome: 85606
	},
	{
		rank: 11,
		name: 'Jacksonville',
		state: 'FL',
		population: 1009833,
		homeless: 1689,
		homelessPerCapita: 16.7,
		costOfLivingIndex: 96.2,
		medianIncome: 60987
	},
	{
		rank: 12,
		name: 'Fort Worth',
		state: 'TX',
		population: 1008106,
		homeless: 2157,
		homelessPerCapita: 21.4,
		costOfLivingIndex: 92.1,
		medianIncome: 70349
	},
	{
		rank: 13,
		name: 'San Jose',
		state: 'CA',
		population: 971233,
		homeless: 9903,
		homelessPerCapita: 102.0,
		costOfLivingIndex: 214.0,
		medianIncome: 148536
	},
	{
		rank: 14,
		name: 'San Francisco',
		state: 'CA',
		population: 808437,
		homeless: 8323,
		homelessPerCapita: 102.9,
		costOfLivingIndex: 179.6,
		medianIncome: 139801
	},
	{
		rank: 15,
		name: 'Seattle',
		state: 'WA',
		population: 749256,
		homeless: 16385,
		homelessPerCapita: 218.7,
		costOfLivingIndex: 156.8,
		medianIncome: 115252
	},
	{
		rank: 16,
		name: 'Denver',
		state: 'CO',
		population: 716577,
		homeless: 9065,
		homelessPerCapita: 126.5,
		costOfLivingIndex: 128.7,
		medianIncome: 85853
	},
	{
		rank: 17,
		name: 'Washington',
		state: 'DC',
		population: 678972,
		homeless: 4922,
		homelessPerCapita: 72.5,
		costOfLivingIndex: 152.1,
		medianIncome: 101722
	},
	{
		rank: 18,
		name: 'Boston',
		state: 'MA',
		population: 653833,
		homeless: 20457,
		homelessPerCapita: 312.9,
		costOfLivingIndex: 152.4,
		medianIncome: 84853
	},
	{
		rank: 19,
		name: 'Nashville',
		state: 'TN',
		population: 689447,
		homeless: 2270,
		homelessPerCapita: 32.9,
		costOfLivingIndex: 103.1,
		medianIncome: 72008
	},
	{
		rank: 20,
		name: 'Portland',
		state: 'OR',
		population: 641162,
		homeless: 6312,
		homelessPerCapita: 98.4,
		costOfLivingIndex: 130.9,
		medianIncome: 80295
	},
	{
		rank: 21,
		name: 'Las Vegas',
		state: 'NV',
		population: 660929,
		homeless: 5991,
		homelessPerCapita: 90.6,
		costOfLivingIndex: 106.3,
		medianIncome: 64696
	},
	{
		rank: 22,
		name: 'Detroit',
		state: 'MI',
		population: 633218,
		homeless: 2612,
		homelessPerCapita: 41.3,
		costOfLivingIndex: 89.9,
		medianIncome: 40574
	},
	{
		rank: 23,
		name: 'Memphis',
		state: 'TN',
		population: 621056,
		homeless: 1636,
		homelessPerCapita: 26.3,
		costOfLivingIndex: 83.4,
		medianIncome: 44036
	},
	{
		rank: 24,
		name: 'Louisville',
		state: 'KY',
		population: 620118,
		homeless: 1129,
		homelessPerCapita: 18.2,
		costOfLivingIndex: 90.4,
		medianIncome: 58530
	},
	{
		rank: 25,
		name: 'Baltimore',
		state: 'MD',
		population: 569931,
		homeless: 2061,
		homelessPerCapita: 36.2,
		costOfLivingIndex: 106.8,
		medianIncome: 54124
	},
	{
		rank: 26,
		name: 'Oklahoma City',
		state: 'OK',
		population: 702767,
		homeless: 1502,
		homelessPerCapita: 21.4,
		costOfLivingIndex: 89.0,
		medianIncome: 60097
	},
	{
		rank: 27,
		name: 'Milwaukee',
		state: 'WI',
		population: 563305,
		homeless: 1211,
		homelessPerCapita: 21.5,
		costOfLivingIndex: 92.7,
		medianIncome: 47456
	},
	{
		rank: 28,
		name: 'Albuquerque',
		state: 'NM',
		population: 564036,
		homeless: 2446,
		homelessPerCapita: 43.4,
		costOfLivingIndex: 95.4,
		medianIncome: 57011
	},
	{
		rank: 29,
		name: 'Tucson',
		state: 'AZ',
		population: 546574,
		homeless: 2253,
		homelessPerCapita: 41.2,
		costOfLivingIndex: 94.2,
		medianIncome: 48058
	},
	{
		rank: 30,
		name: 'Fresno',
		state: 'CA',
		population: 545567,
		homeless: 4556,
		homelessPerCapita: 83.5,
		costOfLivingIndex: 103.6,
		medianIncome: 74491
	},
	{
		rank: 31,
		name: 'Sacramento',
		state: 'CA',
		population: 528001,
		homeless: 9278,
		homelessPerCapita: 175.7,
		costOfLivingIndex: 119.4,
		medianIncome: 71572
	},
	{
		rank: 32,
		name: 'Atlanta',
		state: 'GA',
		population: 510823,
		homeless: 3782,
		homelessPerCapita: 74.0,
		costOfLivingIndex: 112.4,
		medianIncome: 69164
	},
	{
		rank: 33,
		name: 'Kansas City',
		state: 'MO',
		population: 508394,
		homeless: 1956,
		homelessPerCapita: 38.5,
		costOfLivingIndex: 93.8,
		medianIncome: 60988
	},
	{
		rank: 34,
		name: 'Long Beach',
		state: 'CA',
		population: 466742,
		homeless: 4103,
		homelessPerCapita: 87.9,
		costOfLivingIndex: 147.2,
		medianIncome: 91318
	},
	{
		rank: 35,
		name: 'Colorado Springs',
		state: 'CO',
		population: 491383,
		homeless: 2316,
		homelessPerCapita: 47.1,
		costOfLivingIndex: 103.2,
		medianIncome: 77547
	},
	{
		rank: 36,
		name: 'Miami',
		state: 'FL',
		population: 449514,
		homeless: 3260,
		homelessPerCapita: 72.5,
		costOfLivingIndex: 122.1,
		medianIncome: 48081
	},
	{
		rank: 37,
		name: 'Oakland',
		state: 'CA',
		population: 433823,
		homeless: 5055,
		homelessPerCapita: 116.5,
		costOfLivingIndex: 167.4,
		medianIncome: 89483
	},
	{
		rank: 38,
		name: 'Minneapolis',
		state: 'MN',
		population: 429954,
		homeless: 3297,
		homelessPerCapita: 76.7,
		costOfLivingIndex: 108.6,
		medianIncome: 77732
	},
	{
		rank: 39,
		name: 'Honolulu',
		state: 'HI',
		population: 343302,
		homeless: 6530,
		homelessPerCapita: 190.2,
		costOfLivingIndex: 186.3,
		medianIncome: 93521
	},
	{
		rank: 40,
		name: 'Tampa',
		state: 'FL',
		population: 403364,
		homeless: 1612,
		homelessPerCapita: 40.0,
		costOfLivingIndex: 102.2,
		medianIncome: 84114
	}
];

// Helper function to format numbers
export function formatNumber(num: number): string {
	return num.toLocaleString();
}

// Helper function to format currency
export function formatCurrency(num: number): string {
	return '$' + num.toLocaleString();
}

// Helper function to format percentage
export function formatPerCapita(num: number): string {
	return num.toFixed(1);
}
