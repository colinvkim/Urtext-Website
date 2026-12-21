/** Finds whole words the way the app does: any case, either apostrophe, hyphens and contractions kept together. */
const words = /[\p{L}\p{N}_][\p{L}\p{M}\p{N}_]*(?:['-][\p{L}\p{N}_][\p{L}\p{M}\p{N}_]*)*/gu;

const normalize = (text: string) => text.normalize('NFC').replaceAll('’', "'").toLowerCase();

/** One word, tidied for counting, or null when the input isn't a single word. */
export function oneWord(input: string): string | null {
	const word = normalize(input.trim());
	const found = word.match(words);
	return found?.length === 1 && found[0] === word ? word : null;
}

/** The start and end of every place the word appears in a text. */
export function ranges(word: string, text: string): [number, number][] {
	return [...normalize(text).matchAll(words)]
		.filter(([match]) => match === word)
		.map((match) => [match.index, match.index + match[0].length]);
}

export interface WordTotals {
	mine: number;
	theirs: number;
	matching: number;
}

export function countWord(word: string | null, messages: { text: string; mine: boolean }[]): WordTotals {
	const totals = { mine: 0, theirs: 0, matching: 0 };
	for (const { text, mine } of word ? messages : []) {
		const found = ranges(word!, text).length;
		totals[mine ? 'mine' : 'theirs'] += found;
		if (found) totals.matching += 1;
	}
	return totals;
}

const plural = (count: number, noun: string) => `${count} ${noun}${count === 1 ? '' : 's'}`;

/** The app's own wording for a count. */
export function describe(word: string | null, { mine, theirs, matching }: WordTotals) {
	if (!word) return { result: 'Type one word.', split: 'Matches whole words, ignoring case.' };
	return {
		result: `“${word}” appears ${plural(mine + theirs, 'time')} in ${plural(matching, 'message')}.`,
		split: `You ${mine}, Maya ${theirs}`,
	};
}
