const root = document.querySelector("main") as HTMLElement;
const home = root.innerHTML;
function render() {
	root.innerHTML =
		location.hash === "#booking"
			? "<h2>Страница записи</h2>"
			: location.hash === "#owner"
				? "<h2>Календарь владельца</h2>"
				: home;
}
window.addEventListener("hashchange", render);
render();
