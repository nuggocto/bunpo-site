import { describe, expect, test } from "bun:test";
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { formatSeconds, trials, workedExample } from "../src/data/benchmarks";
import {
	INSTALL_PS1,
	INSTALL_PS1_SHA256,
	INSTALL_SH,
	INSTALL_SH_SHA256,
} from "../src/data/install-scripts";
import { CLI_ASSETS, LATEST_VERSION, releases } from "../src/data/releases";
import { SECURITY_TXT } from "../src/pages/.well-known/security.txt";

const guideSlugs = {
	guides: [
		"bun",
		"csharp",
		"cypress",
		"dart",
		"go",
		"java",
		"jest",
		"minitest",
		"phpunit",
		"playwright",
		"pytest",
		"rspec",
		"swift",
		"vitest",
	],
	ci: ["buildkite", "circleci", "forgejo", "gitlab", "jenkins", "woodpecker"],
};

describe("site content & data integrity", () => {
	test("worked example is genuinely alphabetical by name and balances 22m/12m into 17m/17m", () => {
		const byNameOrder = workedExample.byName.flatMap((m) => m.files.map((f) => f.name));
		expect(byNameOrder).toEqual([...byNameOrder].sort());

		const byTimingFiles = workedExample.byTiming.flatMap((m) => m.files.map((f) => f.name)).sort();
		expect(byTimingFiles).toEqual(byNameOrder);

		const byNameTotals = workedExample.byName.map((m) =>
			m.files.reduce((sum, f) => sum + f.minutes, 0),
		);
		const byTimingTotals = workedExample.byTiming.map((m) =>
			m.files.reduce((sum, f) => sum + f.minutes, 0),
		);
		expect(byNameTotals).toEqual([22, 12]);
		expect(byTimingTotals).toEqual([17, 17]);
	});

	for (const [collection, slugs] of Object.entries(guideSlugs)) {
		const directory = join("src/content", collection);
		test(`${directory} contains the expected guides`, () => {
			expect(readdirSync(directory).sort()).toEqual(slugs.map((slug) => `${slug}.md`));
		});

		test.each(slugs)(`${collection}/%s documents the current release and live queue`, (slug) => {
			const text = readFileSync(join(directory, `${slug}.md`), "utf8");
			expect(text).toContain(LATEST_VERSION);
			expect(text).toContain("## Live queue");
			if (collection === "guides") {
				expect(text).toContain("shell: bash");
				expect(text).toContain(`nuggocto/bunpo@${LATEST_VERSION.split(".")[0]}`);
				expect(text).toContain("0.1.0");
			}
		});
	}

	test.each([
		[5.095, "5.10s"],
		[5.042, "5.04s"],
		[127.6, "2m 08s"],
	] as const)("formatSeconds(%s) returns %s", (seconds, expected) => {
		expect(formatSeconds(seconds)).toBe(expected);
	});

	test("trial scenarios pair before/after bars cleanly and preserve total file counts", () => {
		for (const t of trials) {
			expect(t.beforeBars.length).toBe(t.afterBars.length);
			const beforeFiles = t.beforeBars.reduce((s, b) => s + b.files, 0);
			const afterFiles = t.afterBars.reduce((s, b) => s + b.files, 0);
			expect(beforeFiles, `${t.id} file count mismatch`).toBe(afterFiles);

			// Notes below bars must appear symmetrically across both columns so rows stay aligned.
			for (let i = 0; i < t.beforeBars.length; i++) {
				expect(Boolean(t.beforeBars[i]?.note), `${t.id} row ${i} note symmetry`).toBe(
					Boolean(t.afterBars[i]?.note),
				);
			}
		}
	});

	test("headline gains compare against a count split and match the bars", () => {
		const slowest = (bars: { seconds: number }[]) => Math.max(...bars.map((b) => b.seconds));
		let checked = 0;
		for (const t of trials) {
			if (t.gainLabel !== "saved vs count") continue;
			const before = slowest(t.beforeBars);
			const after = slowest(t.afterBars);
			const percent = Math.round((1 - after / before) * 100);
			expect(t.beforeHeadline, t.id).toBe(formatSeconds(before));
			expect(t.afterHeadline, t.id).toBe(formatSeconds(after));
			expect(t.gainHeadline, t.id).toContain(`${percent}% less`);
			expect(t.gainHeadline, t.id).toStartWith(
				formatSeconds(before - after)
					.replace(/^0m /, "")
					.replace(/\.\d+s$/, "s"),
			);
			checked++;
		}
		expect(checked).toBe(3);
	});

	test("homepage result claims match the trial: half the wait, 7s apart instead of 3 min", () => {
		const trial = trials.find((t) => t.id === "majlisna-backend");
		const before = trial?.beforeBars.map((b) => b.seconds) ?? [];
		const after = trial?.afterBars.map((b) => b.seconds) ?? [];
		const spread = (times: number[]) => Math.max(...times) - Math.min(...times);
		expect(Math.max(...after) / Math.max(...before)).toBeCloseTo(0.5, 2);
		expect(Math.round(spread(after))).toBe(7);
		expect(Math.round(spread(before) / 60)).toBe(3);
	});

	test("latest release matches changelog top entry", () => {
		expect(releases[0]?.version).toBe(LATEST_VERSION);
	});

	test("latest release provides valid SHA-256 hashes for all six CLI assets", () => {
		const latest = releases.find((r) => r.version === LATEST_VERSION);
		expect(latest, `missing release entry for ${LATEST_VERSION}`).toBeDefined();
		expect(latest?.checksums, `missing checksums for ${LATEST_VERSION}`).toBeDefined();
		for (const asset of CLI_ASSETS) {
			const hash = latest?.checksums?.[asset];
			expect(hash, `missing SHA-256 for ${asset}`).toBeDefined();
			expect(hash, `invalid SHA-256 for ${asset}`).toMatch(/^[0-9a-f]{64}$/);
		}
	});

	test.each([
		["install.sh", INSTALL_SH, `PINNED_VERSION='${LATEST_VERSION}'`, INSTALL_SH_SHA256],
		["install.ps1", INSTALL_PS1, `$pinnedVersion = "${LATEST_VERSION}"`, INSTALL_PS1_SHA256],
	])("%s pins the latest release and matches its checksum", (_, script, pin, hash) => {
		expect(script).toContain(pin);
		expect(createHash("sha256").update(script, "utf8").digest("hex")).toBe(hash);
	});

	test("install.ps1 has no variable directly followed by a colon", () => {
		// PowerShell reads "$name:" as a drive-qualified variable and refuses to parse
		// the whole script, so write "${name}:" instead. $env: is the one intended use.
		const bad = INSTALL_PS1.match(/\$(?!env:)[A-Za-z_]\w*:/g) ?? [];
		expect(bad).toEqual([]);
	});

	test("install scripts handle POSIX signals and WOW64 PowerShell architecture", () => {
		expect(INSTALL_SH).toContain("trap cleanup EXIT\n");
		expect(INSTALL_SH).toContain("trap 'exit 130' INT\n");
		expect(INSTALL_SH).toContain("trap 'exit 143' TERM\n");
		expect(INSTALL_PS1).toContain("$env:PROCESSOR_ARCHITEW6432");
	});

	test("security.txt names both contacts and expires within a year", () => {
		// RFC 9116: Contact and Expires are required, and Expires should be under a year away.
		expect(SECURITY_TXT).toContain("Contact: mailto:security@bunpo.org\n");
		expect(SECURITY_TXT).toContain(
			"Contact: https://github.com/nuggocto/bunpo/security/advisories/new\n",
		);
		const expires = Date.parse(SECURITY_TXT.match(/^Expires: (.+)$/m)?.[1] ?? "");
		const days = (expires - Date.now()) / 86_400_000;
		expect(days).toBeGreaterThan(300);
		expect(days).toBeLessThan(365);
	});
});

describe("built static output (when dist/ exists)", () => {
	const hasDist = existsSync("dist/index.html");
	const htmlFiles = hasDist
		? readdirSync("dist", { recursive: true, encoding: "utf8" })
				.filter((path) => path.endsWith(".html"))
				.map((path) => join("dist", path))
		: [];

	test.if(hasDist)("all required pages are built", () => {
		for (const page of [
			"dist/index.html",
			"dist/install/index.html",
			"dist/install.sh",
			"dist/install.ps1",
			"dist/cli/index.html",
			"dist/queue/index.html",
			"dist/llms.txt",
			"dist/llms-full.txt",
			"dist/404.html",
			"dist/guides/index.html",
			...guideSlugs.guides.map((slug) => `dist/guides/${slug}/index.html`),
			...guideSlugs.ci.map((slug) => `dist/ci/${slug}/index.html`),
			"dist/benchmarks/index.html",
			"dist/changelog/index.html",
			"dist/_headers",
			"dist/favicon.png",
			"dist/robots.txt",
			"dist/sitemap.xml",
			"dist/brand/og.png",
			"dist/brand/mitsu-404.webp",
			"dist/scripts/mobile-nav.js",
		]) {
			expect(existsSync(page), `missing built artifact: ${page}`).toBe(true);
		}
	});

	test.if(hasDist)("home links to the queue replay and the queue cites the trial", () => {
		const queueHtml = readFileSync("dist/queue/index.html", "utf8");
		expect(queueHtml).toContain("data-queue-replay");
		expect(queueHtml).toContain('id="cloudflare"');
		expect(queueHtml).toContain("2026-11-25-cloudflare-free-trial.md");

		const homeHtml = readFileSync("dist/index.html", "utf8");
		expect(homeHtml).toContain("/queue#replay");
	});

	test.if(hasDist)("sitemap and LLM references include the public documentation", () => {
		const sitemap = readFileSync("dist/sitemap.xml", "utf8");
		expect(sitemap).toContain("https://bunpo.org/cli/");
		expect(sitemap).toContain("https://bunpo.org/queue/");

		const llms = readFileSync("dist/llms.txt", "utf8");
		expect(llms).toContain("https://bunpo.org/cli/");
		expect(llms).toContain("https://bunpo.org/queue/");
		expect(llms).toContain("https://bunpo.org/llms-full.txt");
		expect(llms).toContain(LATEST_VERSION);
		expect(llms.toLowerCase()).not.toContain("upcoming");

		const llmsFull = readFileSync("dist/llms-full.txt", "utf8");
		expect(llmsFull).toContain("bunpo split");
		expect(llmsFull).toContain("bunpo summary");
		expect(llmsFull).toContain("bunpo --queue");
		expect(llmsFull).toContain("bunpo-server");
		expect(llmsFull).toContain("Guide: Bunpō with pytest");
		expect(llmsFull).toContain("Guide: Bunpō with Go");
		expect(llmsFull).toContain("CI guide: Bunpō on GitLab CI");
	});

	test.if(hasDist)("every brand image URL carries a content hash", () => {
		for (const page of ["dist/index.html", "dist/404.html", "dist/install/index.html"]) {
			const urls = [...readFileSync(page, "utf8").matchAll(/"[^"]*(\/brand\/[^"]+)"/g)];
			expect(urls.length).toBeGreaterThan(0);
			for (const [, url] of urls) expect(url, page).toMatch(/\?v=[0-9a-f]{10}$/);
		}
	});

	test.if(hasDist)("built HTML has no executable inline scripts (CSP script-src 'self')", () => {
		for (const file of htmlFiles) {
			const html = readFileSync(file, "utf8");
			for (const m of html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)) {
				const attrs = m[1] ?? "";
				const isExternal = /\bsrc=/.test(attrs);
				const isJsonData = /type=["']application\/json["']/.test(attrs);
				expect(isExternal || isJsonData, `unexpected inline script in ${file}`).toBe(true);
			}
		}
	});

	test.if(hasDist)("internal links resolve to built files", () => {
		for (const file of htmlFiles) {
			const html = readFileSync(file, "utf8");
			for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) {
				expect(html, `missing section #${id} in ${file}`).toContain(`id="${id}"`);
			}
			for (const m of html.matchAll(/(?:href|src|srcset)="(\/[^"#?]*)(?:[?#][^"]*)?"/g)) {
				const target = m[1];
				const asFile = join("dist", target);
				const asIndex = join("dist", target, "index.html");
				expect(
					existsSync(asFile) || existsSync(asIndex),
					`broken internal link ${target} in ${file}`,
				).toBe(true);
			}
		}
	});
});
