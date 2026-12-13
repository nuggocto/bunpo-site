const install = document.querySelector("#quick-install");
const link = document.querySelector("[data-quick-install]");

if (link && typeof install?.showModal === "function") {
	link.setAttribute("aria-haspopup", "dialog");
	link.addEventListener("click", (event) => {
		if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
		event.preventDefault();
		install.showModal();
	});
	install.querySelector(".close").addEventListener("click", () => install.close());
	install.addEventListener("click", (event) => {
		if (event.target !== install) return;
		const { left, top, right, bottom } = install.getBoundingClientRect();
		if (
			event.clientX < left ||
			event.clientX > right ||
			event.clientY < top ||
			event.clientY > bottom
		) {
			install.close();
		}
	});
}
