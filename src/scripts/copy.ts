/* Wires every [data-copy] button and announces feedback for screen readers. */
let liveRegion: HTMLSpanElement | null = null;

function announce(message: string): void {
	if (!liveRegion) {
		liveRegion = document.createElement("span");
		liveRegion.className = "sr-only";
		liveRegion.setAttribute("role", "status");
		liveRegion.setAttribute("aria-live", "polite");
		liveRegion.setAttribute("aria-atomic", "true");
		document.body.appendChild(liveRegion);
	}
	liveRegion.textContent = "";
	window.requestAnimationFrame(() => {
		if (liveRegion) liveRegion.textContent = message;
	});
}

for (const btn of document.querySelectorAll<HTMLButtonElement>("[data-copy]")) {
	const label = btn.textContent;
	let timer = 0;

	btn.addEventListener("click", async () => {
		try {
			await navigator.clipboard.writeText(btn.dataset.copy ?? "");
			btn.textContent = "copied";
			announce("Copied to clipboard");
		} catch {
			btn.textContent = "select to copy";
			announce("Copy failed; select text to copy");
		}
		window.clearTimeout(timer);
		timer = window.setTimeout(() => {
			btn.textContent = label;
		}, 1400);
	});
}
