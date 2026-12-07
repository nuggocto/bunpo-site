const mobileNav = document.querySelector("[data-mobile-nav]");
if (mobileNav instanceof HTMLDetailsElement) {
	document.addEventListener("click", (e) => {
		if (mobileNav.open && e.target instanceof Node && !mobileNav.contains(e.target)) {
			mobileNav.open = false;
		}
	});
	document.addEventListener("keydown", (e) => {
		if (e.key === "Escape" && mobileNav.open) {
			mobileNav.open = false;
		}
	});
}
