import { listMeetingTypes } from "./generated/sdk.gen";
import { renderSlots } from "./slots";

export async function renderBooking(root: HTMLElement) {
	root.innerHTML = "<h2>Страница записи</h2>";
	const status = document.createElement("p");
	status.setAttribute("role", "status");
	status.textContent = "Загружаем типы встреч…";
	root.append(status);

	try {
		const { data: types } = await listMeetingTypes({ throwOnError: true });
		if (types.length === 0) {
			status.textContent = "Типов встреч пока нет.";
			return;
		}

		const catalog = document.createElement("ul");
		catalog.className = "catalog";
		catalog.setAttribute("aria-label", "Типы встреч");
		const slots = document.createElement("section");

		for (const type of types) {
			const item = document.createElement("li");
			const name = document.createElement("h3");
			name.textContent = type.name;
			const description = document.createElement("p");
			description.textContent = type.description;
			const duration = document.createElement("small");
			duration.textContent = `${type.duration} мин`;
			const select = document.createElement("button");
			select.type = "button";
			select.textContent = "Выбрать";
			select.setAttribute("aria-label", `Выбрать «${type.name}»`);
			select.addEventListener("click", () => renderSlots(slots, type));
			item.append(duration, name, description, select);
			catalog.append(item);
		}

		status.replaceWith(catalog, slots);
	} catch {
		status.textContent = "Не удалось загрузить типы встреч.";
	}
}
