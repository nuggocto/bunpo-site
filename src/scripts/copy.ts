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

function wireCopy(btn: HTMLButtonElement, getText: () => string): void {
	const feedback = btn.querySelector<HTMLElement>("[data-copy-feedback]") ?? btn;
	const label = feedback.textContent;
	let timer = 0;

	btn.addEventListener("click", async () => {
		try {
			await navigator.clipboard.writeText(getText());
			feedback.textContent = "copied";
			announce("Copied to clipboard");
		} catch {
			feedback.textContent = "select to copy";
			announce("Copy failed; select text to copy");
		}
		window.clearTimeout(timer);
		timer = window.setTimeout(() => {
			feedback.textContent = label;
		}, 1400);
	});
}

for (const btn of document.querySelectorAll<HTMLButtonElement>("[data-copy]")) {
	wireCopy(btn, () => btn.dataset.copy ?? "");
}

// Give Markdown snippets the same controls as the install commands.
for (const pre of document.querySelectorAll<HTMLPreElement>(".prose pre.astro-code")) {
	const frame = document.createElement("div");
	frame.className = "code-frame";
	const bar = document.createElement("div");
	bar.className = "code-bar";
	const language = pre.dataset.language?.toUpperCase() || "Code";
	bar.textContent = language;
	const button = document.createElement("button");
	button.type = "button";
	button.className = "copy-btn";
	button.textContent = "Copy";
	button.setAttribute("aria-label", `Copy ${language} snippet`);
	wireCopy(button, () => pre.textContent);
	bar.append(button);
	pre.replaceWith(frame);
	frame.append(bar, pre);
}
