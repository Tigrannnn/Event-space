const SIGNALS = ['pointerdown', 'pointermove', 'wheel', 'touchstart', 'keydown'] as const;

const waiting = new Set<() => void>();
let confirmed = false;
let listening = false;

function confirm(event: Event): void {
	if (!event.isTrusted || document.visibilityState !== 'visible') return;

	confirmed = true;
	for (const signal of SIGNALS) window.removeEventListener(signal, confirm, true);

	const callbacks = [...waiting];
	waiting.clear();
	for (const callback of callbacks) callback();
}

export function onHumanSignal(callback: () => void): () => void {
	if (navigator.webdriver) return () => undefined;

	if (confirmed) {
		callback();
		return () => undefined;
	}

	waiting.add(callback);
	if (!listening) {
		listening = true;
		for (const signal of SIGNALS) {
			window.addEventListener(signal, confirm, { capture: true, passive: true });
		}
	}
	return () => {
		waiting.delete(callback);
	};
}
