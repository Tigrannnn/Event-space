export function squareOnHeight(element: HTMLElement | null) {
	if (!element) return;

	const sync = () => {
		element.style.width = '';
		const natural = element.offsetWidth;
		const height = element.offsetHeight;

		element.style.width = `${Math.max(natural, height)}px`;
	};

	sync();

	const observer = new ResizeObserver(sync);
	observer.observe(element.parentElement ?? element);

	return () => observer.disconnect();
}
