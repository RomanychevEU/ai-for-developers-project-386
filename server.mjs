import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
export function app() {
	return createServer(async (req, res) => {
		const path = req.url === "/" ? "/index.html" : req.url;
		if (!/^\/(index\.html|assets\/[\w.-]+\.(js|css))$/.test(path)) {
			res.writeHead(404).end();
			return;
		}
		try {
			const data = await readFile(`dist${path}`);
			res.setHeader(
				"Content-Type",
				path.endsWith(".js")
					? "text/javascript"
					: path.endsWith(".css")
						? "text/css"
						: "text/html; charset=utf-8",
			);
			res.end(data);
		} catch {
			res.writeHead(404).end();
		}
	});
}
if (import.meta.main) app().listen(Number(process.env.PORT || 3000), "0.0.0.0");
