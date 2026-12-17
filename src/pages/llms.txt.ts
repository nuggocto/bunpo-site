import type { APIRoute } from "astro";
import { LATEST_VERSION } from "../data/releases";
import { getOrderedGuides } from "../lib/guides";

export const GET: APIRoute = async ({ site }) => {
	const guides = await getOrderedGuides("guides");
	const ciGuides = await getOrderedGuides("ci");
	const url = (p: string) => new URL(p, site).href;

	const lines = [
		"# Bunpō",
		"",
		`> Split CI test suites across parallel machines by recorded file timings and verify every file was assigned once (static mode, no server), or pull batches from a self-hosted live queue (--queue, Cloudflare Worker or bunpo-server). Current release: ${LATEST_VERSION}.`,
		"",
		"## Documentation",
		"",
		`- [Install](${url("/install/")}): GitHub Action (nuggocto/bunpo@v1), static binaries with SHA256SUMS (bunpo and bunpo-server), and Go install`,
		`- [CLI reference](${url("/cli/")}): every bunpo and bunpo-server command, flag, exit code, env var, CI provider detection rule, and .bunpo/ file`,
		`- [Live queue & replay](${url("/queue/")}): recorded 8-machine build replay (/queue#replay), static vs. --queue guidance, Cloudflare Durable Objects architecture and Free-plan trial numbers, and bunpo-server overview`,
		`- [Benchmarks & trials](${url("/benchmarks/")}): measured runs on production suites and synthetic benchmarks`,
		`- [Changelog](${url("/changelog/")}): release history starting at v0.0.1`,
		`- [Full LLM reference](${url("/llms-full.txt")}): complete CLI reference, live queue summary, all ${guides.length} runner guides, and all ${ciGuides.length} CI platform guides in one text file`,
		"",
		"## Runner guides",
		"",
		...guides.map((g) => `- [${g.data.title}](${url(`/guides/${g.id}/`)}): ${g.data.summary}`),
		"",
		"## CI platform guides",
		"",
		...ciGuides.map((c) => `- [${c.data.title}](${url(`/ci/${c.id}/`)}): ${c.data.summary}`),
		"",
		"## Source & specifications",
		"",
		"- [GitHub repository](https://github.com/nuggocto/bunpo)",
		"- [Choosing a machine count with bunpo estimate](https://github.com/nuggocto/bunpo/blob/shrek/docs/ci-cost.md)",
		"- [Queue HTTP protocol specification](https://github.com/nuggocto/bunpo/blob/shrek/docs/queue-protocol.md)",
		"- [Self-hosting guide](https://github.com/nuggocto/bunpo/blob/shrek/docs/self-hosting.md)",
		"",
	];

	return new Response(lines.join("\n"), {
		headers: { "Content-Type": "text/plain; charset=utf-8" },
	});
};
