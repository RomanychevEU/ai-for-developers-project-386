const DEFAULT_TYPES = [
	{
		id: "intro",
		name: "Знакомство",
		description: "Короткий звонок, чтобы познакомиться и обсудить ваш вопрос.",
		duration: 15,
	},
	{
		id: "consultation",
		name: "Консультация",
		description: "Подробно обсудим задачу и возможные решения.",
		duration: 45,
	},
];

export function createTypes() {
	return new Map(DEFAULT_TYPES.map((type) => [type.id, { ...type }]));
}

export function handleTypes(req, res, { types, json }) {
	if (req.method !== "GET") return false;
	json(res, 200, [...types.values()]);
	return true;
}
