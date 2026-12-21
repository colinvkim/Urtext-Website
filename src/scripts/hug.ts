/**
 * Shrinks wrapped bubbles to their longest line, as Messages does.
 * CSS alone keeps them as wide as the space the text was offered.
 */
function hug() {
	const bubbles = [...document.querySelectorAll<HTMLElement>('h2.bubble, .say')];
	for (const bubble of bubbles) bubble.style.width = '';

	const sizes = bubbles.map((bubble) => {
		const text = document.createRange();
		text.selectNodeContents(bubble);
		const { width, paddingLeft, paddingRight } = getComputedStyle(bubble);
		const full = parseFloat(width);
		// A bubble may be mid-animation, so undo its scale.
		const scale = bubble.getBoundingClientRect().width / full;
		const line = text.getBoundingClientRect().width / scale;
		return { full, snug: Math.ceil(line + parseFloat(paddingLeft) + parseFloat(paddingRight)) };
	});

	// One-line bubbles already fit, and some change their text later.
	bubbles.forEach((bubble, index) => {
		const { full, snug } = sizes[index];
		if (snug < full - 1) bubble.style.width = `${snug}px`;
	});
}

/** Safari can run scripts before styles apply, so this waits for layout and follows it. */
export function keepHugging() {
	new ResizeObserver(() => requestAnimationFrame(hug)).observe(document.body);
}
