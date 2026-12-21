/** The invented people on this page. `src/data/sample.json` counts their messages. */
export const people = {
	maya: { name: 'Maya', art: '🌻', from: '#ffe08a', to: '#f2a93b' },
	theo: { name: 'Theo', art: 'TM', from: '#6e86a6', to: '#3c4f6b' },
	mom: { name: 'Mom', art: '🪴', from: '#c5e8b7', to: '#6db56b' },
	priya: { name: 'Priya', art: '🐈‍⬛', from: '#d9c2ff', to: '#9b78e6' },
	jonah: { name: 'Jonah', art: 'JW', from: '#ff9e6b', to: '#de5a34' },
	dani: { name: 'Dani', art: '🦩', from: '#ffd3de', to: '#f58ca8' },
	sam: { name: 'Sam', art: 'SC', from: '#5cc8be', to: '#1f8a86' },
	noor: { name: 'Noor', art: '🌙', from: '#5d6bd8', to: '#2a2f78' },
	eli: { name: 'Eli', art: '🛹', from: '#ffb8a8', to: '#e8705c' },
} as const;

export type PersonKey = keyof typeof people;
export const person = (key: string) => people[key as PersonKey];
export const count = (value: number) => value.toLocaleString('en-US');
