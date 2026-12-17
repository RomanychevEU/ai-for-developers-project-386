import type { MeetingType } from "./generated/types.gen";

export function renderSlots(root: HTMLElement, type: MeetingType) {
	const selected = document.createElement("p");
	selected.setAttribute("role", "status");
	selected.textContent = `Выбран тип встречи «${type.name}».`;
	root.replaceChildren(selected);
}
