/** Tally marks in the app icon's proportions: four strokes, then one across them. */
const strokes = [
	'M407 343V553',
	'M477 343V553',
	'M547 343V553',
	'M617 343V553',
	'M362 524L662 372',
];

export function tally(total: number): string {
	const groups = Array.from({ length: Math.ceil(total / 5) }, (_, group) => {
		const marks = Math.min(5, total - group * 5);
		const paths = strokes
			.slice(0, marks)
			.map((d, mark) => `<path d="${d}" pathLength="1" style="--i:${group * 5 + mark}"/>`)
			.join('');
		return `<svg viewBox="330 310 364 276">${paths}</svg>`;
	});
	return groups.join('');
}
