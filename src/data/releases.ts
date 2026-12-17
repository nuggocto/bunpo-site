export const CLI_ASSETS = [
	"bunpo-linux-amd64",
	"bunpo-linux-arm64",
	"bunpo-darwin-amd64",
	"bunpo-darwin-arm64",
	"bunpo-windows-amd64.exe",
	"bunpo-windows-arm64.exe",
] as const;

export type CliAsset = (typeof CLI_ASSETS)[number];
export type ReleaseChecksums = Record<CliAsset, string>;

export interface Release {
	version: string;
	date: string;
	summary: string;
	url: string;
	notes: string[];
	checksums?: ReleaseChecksums;
}

export const LATEST_VERSION = "v1.1.0";

export const releases: Release[] = [
	{
		version: "v1.1.0",
		date: "2026-12-17",
		summary:
			"Bunpō v1.1.0 helps you choose how many machines to use and see how the queue split the work.",
		url: "https://github.com/nuggocto/bunpo/releases/tag/v1.1.0",
		notes: [
			"bunpo estimate compares finish time and total runner time across different numbers of equal-speed machines. Set a target to find the fewest machines likely to meet it.",
			"bunpo --queue --status shows batch sizes, lease times, retries and recoveries for finished builds with no unresolved tests or conflicts.",
			"Use --min-batch-duration 10s to group short tests into fewer batches and start the test runner less often. Larger batches can slow recovery if a worker drops out.",
			"Before using --min-batch-duration, upgrade the queue server, then all clients. Do not downgrade while the server retains builds with a positive minimum. The v1.0.3 standalone server can delete logs that contain only the initialization record for those builds.",
		],
		checksums: {
			"bunpo-linux-amd64": "151522aae240002fd0fa51e7b722a6c9849fdd3d8956c235e186cda79b9c5d59",
			"bunpo-linux-arm64": "cf023211a9b31acabaf6a12448b7f673ea84526538227098ffc84c54c83a9eef",
			"bunpo-darwin-amd64": "ea8552964a79c51ea27923ad54e6a616ec9dfac383c96f4afff898dde8756977",
			"bunpo-darwin-arm64": "2ac84d842d821fc31bfbce2f60060f2474495674938bf6a9bbbf56c26b2288c4",
			"bunpo-windows-amd64.exe": "bb9f7e99248c030a0f07d091b9be541faa67bcd11bd2e51e0cf68639fe059ee3",
			"bunpo-windows-arm64.exe": "94d9a0e175cd1f006c0a3d4c1fbbba51ae445784a27d32d06aa116435a07fee7",
		},
	},
	{
		version: "v1.0.3",
		date: "2026-12-16",
		summary: "Bunpō v1.0.3 simplifies CLI configuration, file writes and queue validation.",
		url: "https://github.com/nuggocto/bunpo/releases/tag/v1.0.3",
		notes: [
			"CLI flags, timing caches, manifests, plans, run reports and the queue protocol remain compatible. No migration is needed.",
			"bunpo record and bunpo --queue now share report options and validation. The CLI and queue runner use the same atomic file writer.",
			"Both queue servers reuse lease checks and report replay logic.",
		],
		checksums: {
			"bunpo-linux-amd64": "2c05afe4c57483be010d8cbaacbebc659526802b2f519f3da963d933a9e4091c",
			"bunpo-linux-arm64": "aad4e7ca15d937ed643d43c29de2d47261922c008b1840f87f4746b83f3caa1e",
			"bunpo-darwin-amd64": "5da9502181965cf80e6f1b2763b3e1c7e4b3d341f47be38298bbcfacb7ce5262",
			"bunpo-darwin-arm64": "5810c96974f5a2ffdb4b235806835a0215cc8ea3c374f09723dd4ba150beee37",
			"bunpo-windows-amd64.exe": "21d25b1468fb85ddb96ceafd474d875f3c08af9761a99885475c0f24c1cf6d6c",
			"bunpo-windows-arm64.exe": "72ce80595c09d99df860325a8d2a567a2df6315e874d7740b8809d3a3d7629e2",
		},
	},
	{
		version: "v1.0.2",
		date: "2026-12-16",
		summary: "Bunpō v1.0.2 speeds up test splits, recording and single-test queue scheduling.",
		url: "https://github.com/nuggocto/bunpo/releases/tag/v1.0.2",
		notes: [
			"Bunpō reads timing caches and run reports with fewer allocations and computes medians only for tests in the current inventory.",
			"Splits on equal-speed machines are faster, especially without timing history. Test assignments stay the same.",
			"Recording reuses the sorted manifest and sorts only unexpected test names for diagnostics.",
			"Upgrade bunpo-server or redeploy the Cloudflare Worker for faster scheduling with --max-batch 1. CLI flags, file formats and the queue protocol remain compatible.",
		],
		checksums: {
			"bunpo-linux-amd64": "817db2b91c59e21e9868c406ee59e91be110fc0c786f88bacc981928559c60a4",
			"bunpo-linux-arm64": "b5c6b753ca6fca00066db6339cfb243805f5a19349c5b0744f5609c36801be1d",
			"bunpo-darwin-amd64": "2d32846fd6b0544fe3ca00f7a81ec3ae93e0f04145c9a778915e12bb10e57110",
			"bunpo-darwin-arm64": "08ad356a1f2547d1bb13fc38a774db836e264375e78f22b6c5d0b5a8e77cfb39",
			"bunpo-windows-amd64.exe": "46dd4e51217b83e69a4d7459a6e37389e40df78fbb990c94035185edb16b0a7e",
			"bunpo-windows-arm64.exe": "f1562a48a5675e0369e6f892b376dd15c09932965cac10943a8a97bc6cd498d1",
		},
	},
	{
		version: "v1.0.1",
		date: "2026-12-16",
		summary:
			"Bunpō v1.0.1 fixes dashboard refreshes and keeps the recent-builds list up to date after a Cloudflare index outage.",
		url: "https://github.com/nuggocto/bunpo/releases/tag/v1.0.1",
		notes: [
			"The dashboard retries unreadable responses and keeps the previous test details visible.",
			"When a build finishes, the dashboard reloads the timeline and tests even if the final report shares a timestamp with the previous status.",
			"The Cloudflare Worker retries failed background updates to the recent-builds list even when the build receives no further requests.",
			"Upgrade bunpo-server or redeploy the Worker to get the fixes. CLI flags, timing caches and the queue protocol are unchanged.",
		],
		checksums: {
			"bunpo-linux-amd64": "59b7043072b4cf78cd4ce72116ab2ac1826e87d4d249a6c01a5d458a9504c1e5",
			"bunpo-linux-arm64": "50bfe47f6a44fe164ea11e30839b7dff16bce6249d44691eaf30cac0f29c8a1d",
			"bunpo-darwin-amd64": "7bd38fcdd18a2b5141621fbd23120504a94fd4745738dcc999dabfd41350e113",
			"bunpo-darwin-arm64": "e3b8f2f9713e773717f7d94e2eafd4db93a87731ed0e5d619c0bdc83e97ed2a2",
			"bunpo-windows-amd64.exe": "fbb37aa6102d36661453fcaf9f76af205ec224df9ecbdca7b73c2d1ad1b00f9b",
			"bunpo-windows-arm64.exe": "589020ecb19fc5de2ccbed7e439dfd23900b1837fb2abd507394885f5fcd6307",
		},
	},
	{
		version: "v1.0.0",
		date: "2026-12-12",
		summary:
			"Bunpō 1.0 is the first stable release. It checks every queue report and uses less memory to split and verify large test lists.",
		url: "https://github.com/nuggocto/bunpo/releases/tag/v1.0.0",
		notes: [
			"Switch GitHub Actions workflows to nuggocto/bunpo@v1. The v0 tag stays on the 0.x series. Existing timing caches, manifests, plans, run reports and the queue protocol remain compatible.",
			"Use plain decimal digits for --index and --total. Older versions interpreted 010 as 8. Use 10 for machine 10.",
			"Each --report in queue mode must contain at least one test entry. An empty report now triggers a batch retry when attempts remain.",
			"Failed commands clear old output after malformed flags when the directory and machine are known. Verification and queue diagnostics quote control characters in test names.",
			"The dashboard keeps your selected test filter when the initial build request finishes late.",
			"The CLI, server and Docker image use Go 1.27.5 for standard library security fixes.",
		],
		checksums: {
			"bunpo-linux-amd64": "121db1d11d4ad9d3028b3edd98a460139bac0fe8a784057f96014b573840c677",
			"bunpo-linux-arm64": "d6cfaff8344f7ba0bc5fb11cbcdae8390654a61ed85a742ee508d998504ffa4f",
			"bunpo-darwin-amd64": "4fb4d6486108ec8c8098583aadd2877588ba839a4aedaa7c079311ad887152d1",
			"bunpo-darwin-arm64": "96043770c64fdf50bd3d17ffad9d670c7f88ecc7e11cc2970ade43fda02caeeb",
			"bunpo-windows-amd64.exe": "82a760d5b5868d5cea28feb29b4583584edeaa869a8a4fb50e9a199a54c6c76a",
			"bunpo-windows-arm64.exe": "39ed5a712aebf081f1b906fc90cf265c820a5083dbecd097916e8c0a904ad521",
		},
	},
	{
		version: "v0.3.1",
		date: "2026-12-08",
		summary:
			"Escape control characters in --queue --status warnings, point the Vitest missing-file hint to --format lines, and clean up build, docs, and test helpers.",
		url: "https://github.com/nuggocto/bunpo/releases/tag/v0.3.1",
		notes: [
			"Upgrading from v0.3.0: no CLI flag, timings.json, manifest, plan, run report, or queue protocol format changes.",
			"Escaped control characters in --queue --status problem paths and init-conflict warnings using the same safePath formatting as static mode.",
			"Updated the bunpo record missing-file JUnit hint for Vitest to point to the Vitest guide's inline reporter with --format lines, keeping addFileAttribute: true as the JUnit fallback.",
			"Moved test-only EncodeEvent and DecodeEvent helpers out of internal/queue's exported API, dropped unused private package version fields, added a Dockerfile build check to CI, and cleaned up repository documentation.",
		],
		checksums: {
			"bunpo-linux-amd64": "7f189c4481b820a71ae6b7810428273736e84baebfc98477fee16fbccf871187",
			"bunpo-linux-arm64": "760ba9dd90ee1968db8621396fe92d2662934a7e91528891b19e8066a0ac0ca4",
			"bunpo-darwin-amd64": "66f0125e0ec89ed40a15b0dc139291ba7020b4f8217fdf4ff424ced87f7ff8da",
			"bunpo-darwin-arm64": "9e15b8f87b83b4275dbabdeb4cfbf8b10b1c0c352315a8ecb323bcf48e165772",
			"bunpo-windows-amd64.exe": "21cdf67f2c6b97e04c518b0268f9c5fb686a724fbfab94497d711fd194945b51",
			"bunpo-windows-arm64.exe": "2c43536611cf59dcb0dac8372d39a1a2a0a26ba13763d44d105595cdff5e3ba2",
		},
	},
	{
		version: "v0.3.0",
		date: "2026-12-08",
		summary:
			"Swift and iOS guide covering Swift packages (swift test) and build-once Xcode iOS/macOS workflows (xcodebuild + xcresulttool), completing the 0.3.0 milestone alongside speed factors and sub-file splitting.",
		url: "https://github.com/nuggocto/bunpo/releases/tag/v0.3.0",
		notes: [
			"Upgrading from v0.2.2: no CLI, timings.json, manifest, plan, run report, or queue protocol format changes.",
			"Added the Swift and iOS guide covering Swift packages (swift test --parallel --xunit-output in static and live-queue modes, supporting Swift Testing @Suite, XCTestCase, and nested suites) and Xcode iOS/macOS apps (build-once xcodebuild build-for-testing, tar-archived build products, -enumerate-tests, bunpo plan, parallel macos-latest test-without-building -only-testing: shards, xcrun xcresulttool get test-results tests, and ubuntu-latest bunpo verify / merge).",
			"Added Swift 6 golden fixtures (swift:6.4.3-noble), TestGolden/swift, TestRecordRealReports/swift, all 11 static and live-queue guidecheck scenarios, and TestSwiftXcodeWorkflowSyntax.",
			"Verified the Xcode iOS build-once workflow on GitHub Actions macos-latest (Xcode 26.6) and published the trial record.",
		],
		checksums: {
			"bunpo-linux-amd64": "153d4d2bd5dc37d0dbe964a9c854f7d7bb752904c5445fe0c1802a7973ffa171",
			"bunpo-linux-arm64": "40dc161fe44d8fd875890334a77b321e2413107e6b432f6b6240aed6088a27de",
			"bunpo-darwin-amd64": "4f4e7712faf3bb756167cea5765f20aea77da3a428c41a0b067e27baf631537f",
			"bunpo-darwin-arm64": "4cda1f9790d3a666734f46b0b0d1d511dc3e8835c4e65a807fafad2da057a037",
			"bunpo-windows-amd64.exe": "9e97768fac332b7cbfca6fe3836bf4e55f219a06da8820c3ca9923eae2852a0f",
			"bunpo-windows-arm64.exe": "1fdfe9742aa2605eeb876615689cc2ec0877143f6ef1cb488ae122e6fc36f195",
		},
	},
	{
		version: "v0.2.2",
		date: "2026-12-07",
		summary:
			"Sub-file splitting via file::selector identifiers across static mode and the live queue, --case-from name for JUnit, skip markers in --format lines, and real-runner verified sub-file guides for pytest, RSpec, and Playwright.",
		url: "https://github.com/nuggocto/bunpo/releases/tag/v0.2.2",
		notes: [
			"Upgrading from v0.2.1: no timings.json, manifest, plan, run report, or queue protocol version bump is required. Identifiers containing :: are now split into file::selector, and splitting a dominant file requires either the guide's --format lines helper or --case-from name with --format junit.",
			"Added sub-file splitting with file::selector identifiers across static mode (split, plan, record, verify, merge) and the live queue (--queue, bunpo-server, and Cloudflare Worker). Bunpō canonicalizes the file part, keeps the selector verbatim, and rejects mixing <file> and <file>::<selector> in one run while allowing both to coexist in timings.json.",
			"Added opt-in --case-from name (with --format junit, on bunpo record and bunpo --queue) to key <testcase> elements from split files as file::name while keeping unsplit files aggregated by file.",
			"Added a backwards-compatible skip marker to --format lines (path<ws>skip) so fully skipped files and cases stay seen and untimed in timings.json and report skipped in live-queue mode.",
			"Added real-runner verified Splitting a dominant file sections to the pytest, RSpec (including it_behaves_like shared examples), and Playwright guides, tested in both static and live-queue modes by guidecheck.",
		],
		checksums: {
			"bunpo-linux-amd64": "9cdce4620aa976d0413ff84f69c0861ebada190f9add633159acb4a682f282cb",
			"bunpo-linux-arm64": "7cf4d6e4c8b833eefa3ab85fc4805f2a9f0b20e395995d4aec584f28b29e9750",
			"bunpo-darwin-amd64": "204a727bc1c82ebfd97ac6b3856a07279b37c5122f6344c7530367d605758820",
			"bunpo-darwin-arm64": "7f588087705a703adae26f7ccb348a8b732dfa3c54920d2e0cf94ab50e6fde91",
			"bunpo-windows-amd64.exe": "1c2ecad53d6162ee7ef533e5741d145ac81cb53fe317e363fc9e62db2436e63e",
			"bunpo-windows-arm64.exe": "4c735947449712daaffd8af6eb407a4cc2332205e8e9e58a1d8d82fa100f0328",
		},
	},
	{
		version: "v0.2.1",
		date: "2026-12-07",
		summary:
			"Per-machine speed factors (--speeds and BUNPO_SPEEDS) for mixed-speed runners with record-time baseline normalization, plus Cloudflare Worker BuildIndex and status scan fixes.",
		url: "https://github.com/nuggocto/bunpo/releases/tag/v0.2.1",
		notes: [
			"Upgrading from v0.2.0: plan.json, manifest-<index>.json, and report-<index>.json move to version 3 to carry per-machine speed factors. Every job in one run must use the same Bunpō version. timings.json stays at version 2, so existing timing caches work without migration.",
			"Added --speeds and BUNPO_SPEEDS on bunpo plan and bunpo split (comma-separated positive decimals relative to a speed-1 reference, such as --speeds 1.6,1). Dealing minimizes (load + duration) / speed in exact 128-bit integer arithmetic with no floats and hashes canonical speeds into the digest whenever any speed differs from 1; default speed-1 splits keep their exact previous digests.",
			"bunpo record multiplies timed files by the machine's speed from manifest-<index>.json back to speed-1 baseline units (rounded half-up once per file), keeping repeated mixed-speed runs balanced instead of dividing fast-machine durations twice.",
			"Speed-aware summary output shows predicted finish times per machine and checks dominance against the fastest machine's proportional share.",
			"Fixed Cloudflare Worker BuildIndex to drop already-expired builds from in-memory state as well as SQLite, and capped decideStatus problem-list collection at 50 while scanning to match the Go server.",
		],
		checksums: {
			"bunpo-linux-amd64": "e86cf8f891df57ef170aee7b0fef3dfbe5a49523579218be09a24a52c2f760f7",
			"bunpo-linux-arm64": "3584fedf22d66b68f079f50020304b2916c43b2290c4125ca85bba39362403b4",
			"bunpo-darwin-amd64": "dff44efaf77e557e20a3923eb1788e5d5054b0cd367dd837ac860c2f521191bf",
			"bunpo-darwin-arm64": "4a4caa9853fb35a30c9f873be937f26f31980aa133b6c7b18bc4e1c1c43206e0",
			"bunpo-windows-amd64.exe": "eaf581dbb2c158839ccab19df90522511b131b4778fe2406fac92439c7b2c97e",
			"bunpo-windows-arm64.exe": "424c6b844847164f83c7ac71858606ac21b03c9c187e7400da0deb3096f3c9f4",
		},
	},
	{
		version: "v0.2.0",
		date: "2026-12-07",
		summary:
			"CI environment auto-detection, run IDs with timings.json v2 deduplication, bunpo summary and $GITHUB_STEP_SUMMARY output, eight new runner guides, six CI platform guides, and queue and parser hardening.",
		url: "https://github.com/nuggocto/bunpo/releases/tag/v0.2.0",
		notes: [
			"Upgrading from v0.1.x: timings.json, plan.json, manifest-<index>.json, and report-<index>.json move to version 2 to carry run IDs and merged_runs. This release reads timings.json v1 and writes v2 on the next merge; upgrade every branch sharing a cache (or change the cache key prefix) before merging.",
			"Detect --index and --total automatically from BUNPO_INDEX/BUNPO_TOTAL or GitLab CI, Buildkite, and CircleCI, and read run IDs automatically on GitHub Actions, GitLab CI, Buildkite, CircleCI, Forgejo and Gitea Actions, Woodpecker CI, and Jenkins.",
			"Stamp run IDs into plan, manifest, and report files so verify and merge catch cross-run leftovers, and record the last 30 merged_runs in timings.json so re-running merge skips cleanly.",
			"Added bunpo summary for slowest files from timings.json, slowest and flaky-test lines on stderr, and bounded Markdown summaries written to GITHUB_STEP_SUMMARY on merge and --queue --status.",
			"Added eight runner guides (bun test, Minitest, Cypress, PHPUnit, Java and Kotlin, C#, Flutter and Dart, and Go package splitting) and six CI platform guides (GitLab CI, Buildkite, CircleCI, Forgejo and Gitea Actions, Woodpecker CI, and Jenkins).",
			"Skip recording durations for files whose every case was skipped in bunpo record, fail fast when bunpo --queue cannot start the test command, reject empty --format lines reports on non-empty shards, bound untrusted report/timing/init inputs, sanitize control characters in CLI and Markdown output, and fix Cloudflare Worker alarm and BuildIndex edge cases.",
		],
		checksums: {
			"bunpo-linux-amd64": "36dce2a6584adec7b79d24592f8f10f625ca81151d58744a02b185bebd6caa1a",
			"bunpo-linux-arm64": "2624cf9ec2311e8a95b65a7fa7a4684af7401df423d2736c7fadcbec45b68112",
			"bunpo-darwin-amd64": "170e57a6d41fa89d91e35279e4385c53dd8e03777ec60b4992e83d0bcaa40cd6",
			"bunpo-darwin-arm64": "66959627e45e73a11ba3686f08876232840b64da0bed1f736eabb9e9b48f8ad5",
			"bunpo-windows-amd64.exe": "aaa589c570e8b18608eaae2fc5503a708c86bab8d8885a8644d993daaa00a8f9",
			"bunpo-windows-arm64.exe": "4f7295680544075afb76417ed5bf1f9e21d5498d163a23b3be77dd347c4c0aad",
		},
	},
	{
		version: "v0.1.4",
		date: "2026-11-28",
		summary:
			"Windows exit status fix for the live queue, safer queue URL errors, the highest release for @v0, and dashboard fixes.",
		url: "https://github.com/nuggocto/bunpo/releases/tag/v0.1.4",
		notes: [
			"bunpo --queue on Windows now counts a test command exit status above 128 as signaled, as on Linux and macOS, so a crash or Ctrl-C retries sibling files instead of trusting a partial run.",
			"Queue URL errors no longer print the URL, so a password embedded by mistake never reaches CI logs.",
			"bunpo-server's build list returns the storage error instead of a stale running build when saving fails.",
			"uses: nuggocto/bunpo@v0 installs the highest stable v0.x.y release, not the first one GitHub lists.",
			"The dashboard clears the previous build when you open another one, and a double click on a pager no longer loads the same page twice.",
			"bunpo --queue removes its batch file when it exits.",
		],
		checksums: {
			"bunpo-linux-amd64": "10f29b59ebcfd19ef4445c3b739f446d3840e211fca427aad4035d77920b60cb",
			"bunpo-linux-arm64": "0781a64ca29f541519cbf1d9d703195eb6b3497b4c3ac4f3c10d6ede93d2af0e",
			"bunpo-darwin-amd64": "d9458c98c9ac3b4f3712db95175f2b701d2b45872d5fee42885f74152e86615c",
			"bunpo-darwin-arm64": "854393e0359dbd5a1fbd044ae16d6cae02a31d88e0424cb2c5dfa99687f9ec61",
			"bunpo-windows-amd64.exe": "19f9c252d6350a3ed5d524c69ccd5d7dc9a34843b60ccab1bb7bb7b185bbdcd9",
			"bunpo-windows-arm64.exe": "34d44d1e46b0f402911b3287d79755830058a10734ac5b6483acec57e0418d64",
		},
	},
	{
		version: "v0.1.3",
		date: "2026-11-28",
		summary:
			"Live-queue runner and --status fixes, matching cursor and limit rules on both queue servers, safer release promotion, and a corrected systemd example.",
		url: "https://github.com/nuggocto/bunpo/releases/tag/v0.1.3",
		notes: [
			"bunpo-server and the Cloudflare Worker now read the cursor and limit query parameters the same way: plain decimal digits, with cursor from 0 to 20,000.",
			"bunpo --queue stops a batch and exits 1 when heartbeats keep failing past the 2-minute retry budget, instead of retrying forever while the test command runs.",
			"bunpo --queue --status checks the build once more after the last page, so a late init conflict on a failed build no longer produces report-0.json.",
			"The systemd example in docs/self-hosting.md now writes your generated tokens into /etc/bunpo/env. If you copied the old example with its placeholder tokens, rotate both tokens.",
			"Release promotion is serialized and never moves latest or the v0 tag back to an older release.",
			"The bunpo-server container builds offline from the standard library, and the contributor fixture folder is checked for ownership before use.",
		],
		checksums: {
			"bunpo-linux-amd64": "f60b3bd87b3ec69badaee76aafd5d57ed0a42aa317f0390513dc9b1ec1bac8f1",
			"bunpo-linux-arm64": "e454756f60484b8abb4054fe4e8fb105f1bbec743bc8a4b4573e30a2c8c807d0",
			"bunpo-darwin-amd64": "bb44ea7aa1607e99778ba7247be82a67d0786b3d5ca9713bfe71d87eb47310a8",
			"bunpo-darwin-arm64": "a680bd6f385fb96c4b038404c728d453865388e4f43f86ea26688f6808752571",
			"bunpo-windows-amd64.exe": "e5e6672466bb6f6c2239192557c76dcd0346d9acec1e0e06ce7fd5d018c84d18",
			"bunpo-windows-arm64.exe": "af10da9e533901beac9da335e302f0f1c4aa30b42c103944a694826348fea44b",
		},
	},
	{
		version: "v0.1.2",
		date: "2026-11-26",
		summary:
			"Live-queue dashboard fixes for failed detail refreshes, empty timeline pages, and blocked sessionStorage, plus a local-trial prose correction.",
		url: "https://github.com/nuggocto/bunpo/releases/tag/v0.1.2",
		notes: [
			"Keep retrying live-queue dashboard details after a failed page request (such as HTTP 503) even when the build status is already terminal, stopping polling only once timeline and test details catch up or retries run out.",
			'Keep the timeline\'s "Load next 200 tests into timeline" pager visible when the loaded pages have no lease attempts yet.',
			"Show an error message instead of failing silently when signing into the dashboard with sessionStorage blocked, keeping the token field intact.",
			"Correct the LaTabdhir PostgreSQL prose summary in docs/trials/2026-11-21-souhib-local-trial.md to match its measured table (369.0–379.3 s, 2.8–5.7% above the 359 s prediction).",
		],
		checksums: {
			"bunpo-linux-amd64": "df3a23aab1333b1163940c2a844ec6afca6d377b53533fc1d4688033855de7c8",
			"bunpo-linux-arm64": "712f4f1b1efb254add4a1ccc576483235226328879bfc6a23d946353eb5c8e29",
			"bunpo-darwin-amd64": "5d98b5fbe14191bde72e76839e38d8d9d98823181411566dd6b64f5008d92e83",
			"bunpo-darwin-arm64": "3a9280818f26c06433562bcd3b92736f490f9aebba05f7d97f751d7b5e2acbeb",
			"bunpo-windows-amd64.exe": "c630669accd404a774a331c32804d32a5c1607ab56518e049b0db0a78851d85f",
			"bunpo-windows-arm64.exe": "ee688a2a39932145a9c71ce6368b6ae475cfede2d96d7e98d71cfc6c37232478",
		},
	},
	{
		version: "v0.1.1",
		date: "2026-11-26",
		summary:
			"Clean multi-page dashboard refresh, alarm-backed BuildIndex retry on Cloudflare, runner-ID batch filenames, and strict server checksum verification.",
		url: "https://github.com/nuggocto/bunpo/releases/tag/v0.1.1",
		notes: [
			"Reload all loaded timeline and test pages from cursor 0 along the next_cursor chain on live-queue dashboard refresh (stopping early when next_cursor is null), keeping loaded pages without stale states or missed filter matches.",
			"Retry failed BuildIndex updates in the Cloudflare Worker (BuildDO) by alarm with exponential backoff (60 s up to 1 h, capped at 8 retries, never past the 7-day deletion alarm) so finished builds converge without a client request.",
			"Name bunpo --queue batch files by runner ID (queue-<runner-id>.txt) instead of --index so two runners sharing --index and --dir do not overwrite each other's test list.",
			"Fail the bunpo-server release smoke check explicitly when its checksum is missing from SHA256SUMS or does not match.",
		],
	},
	{
		version: "v0.1.0",
		date: "2026-11-26",
		summary:
			"Self-hosted live queue (--queue and --status), Cloudflare Worker, standalone bunpo-server, and shared read-only web dashboard.",
		url: "https://github.com/nuggocto/bunpo/releases/tag/v0.1.0",
		notes: [
			"Added live-queue mode (bunpo --queue and --status) to pull test batches as machines finish, reassign work from killed or slow runners, and write report-0.json for bunpo merge.",
			"Added Cloudflare Worker queue server (worker/) backed by SQLite Durable Objects with 7-day automatic cleanup.",
			"Added standalone Go queue server (bunpo-server) with optional --data persistence, cross-compiled release binaries (6.4 to 7.1 MiB), and a scratch Dockerfile.",
			"Added a shared read-only web dashboard served by both bunpo-server and the Cloudflare Worker, showing recent builds, a per-machine lease timeline, slowest files, and retried or failed tests.",
			"Added CLI reference (docs/cli.md), self-hosting guide, HTTP protocol spec, live-queue workflows in all five runner guides, and Cloudflare Free-plan trial record.",
			"Static mode (split, plan, record, merge, verify, version), .bunpo/ file formats, and exit codes are unchanged. The bunpo CLI grew from 3.2 MiB to 7.0 MiB on linux/amd64 (6.4 to 7.2 MiB across targets) due to Go's standard library HTTP/TLS client.",
		],
	},
	{
		version: "v0.0.7",
		date: "2026-11-23",
		summary:
			"Gated release promotion, hardened Action installer, Playwright anchored regex selection, and cleaner re-runs.",
		url: "https://github.com/nuggocto/bunpo/releases/tag/v0.0.7",
		notes: [
			"Publish releases as prereleases until cross-OS smoke checks pass, then promote stable tags and move @v0.",
			"Forward github.token only on github.com and restrict @v0 major-tag lookup to stable vX.Y.Z tags.",
			"Delete leftover report-<index>.json at the start of bunpo record and format extreme totals without time.Duration overflow.",
			"Switch the Playwright guide from --test-list to case-sensitive anchored regex arguments so filenames starting with '[' work, and widen pytest/Playwright find patterns to match runner defaults including symlinks.",
			"Gate cache saves on passing test runs in all five runner guides and document the full bunpo plan workflow for busy queues.",
		],
	},
	{
		version: "v0.0.6",
		date: "2026-11-22",
		summary: "CLI version flags, Playwright retry clarification, and live GitHub Actions trial.",
		url: "https://github.com/nuggocto/bunpo/releases/tag/v0.0.6",
		notes: [
			"Accept -version and --version alongside bunpo version.",
			"Archived the live GitHub Actions Playwright trial on LaTabdhir (68 specs across x64 and ARM64 self-hosted runners).",
			"Corrected Playwright JUnit retry timing notes and documented heterogeneous self-hosted runners and queue delays.",
		],
	},
	{
		version: "v0.0.5",
		date: "2026-11-22",
		summary:
			"Failed-file markers in --format lines, full-cost Vitest reporter, and 600x fewer split allocations.",
		url: "https://github.com/nuggocto/bunpo/releases/tag/v0.0.5",
		notes: [
			'Support "-" in --format lines reports so failed files stay seen without recording a timing.',
			"Added full-cost Vitest inline reporter and monorepo, coverage-threshold, sidecar, and filtered-suite guide sections.",
			"Rejected null elements inside timings.json samples arrays and clamped report limitReader reads at the byte limit.",
			"Added zero-allocation canonicalization, reused the SHA-256 digest buffer, and parsed valid JSON in a single pass (50k split: 252k to 403 allocations, ~49 ms to ~31 ms).",
			"Paginated major-tag (@v0) lookups in scripts/install.sh and validated matched tags.",
		],
	},
	{
		version: "v0.0.4",
		date: "2026-11-21",
		summary:
			"Stricter nested JSON validation, canonical timing keys, and Vitest file-based test lists.",
		url: "https://github.com/nuggocto/bunpo/releases/tag/v0.0.4",
		notes: [
			"Required nested members in timings.json and run reports, rejected null shards in plan.json, and rejected non-canonical timing keys.",
			"Deleted stale plan.json at the start of bunpo plan and validated --path-prefix upfront in bunpo record.",
			"Switched the Vitest guide to BUNPO_TESTS_FILE=mine.txt to avoid Linux's 128 KiB env-var limit.",
			"Renamed the Action to Bunpo for ASCII Marketplace search and hardened tag checks in the release workflow.",
		],
	},
	{
		version: "v0.0.3",
		date: "2026-11-21",
		summary:
			"First public binary release, GitHub Action, five runner guides, and synthetic benchmarks.",
		url: "https://github.com/nuggocto/bunpo/releases/tag/v0.0.3",
		notes: [
			"Cross-compiled static binaries (Linux, macOS, Windows on x86-64 and ARM64) with SHA256SUMS.",
			"GitHub Action (nuggocto/bunpo@v0) that resolves tags, verifies checksums, and puts bunpo on PATH.",
			"Guides for pytest, Jest, Vitest, RSpec, and Playwright checked against real runners with guidecheck.",
			"GitHub Actions workflow annotations (::warning::, ::error::, ::notice::) and NO_COLOR-aware terminal labels.",
		],
	},
	{
		version: "v0.0.2",
		date: "2026-11-20",
		summary:
			"Complete CLI (split, plan, record, merge, verify), bounded JUnit reader, and manifests.",
		url: "https://github.com/nuggocto/bunpo/releases/tag/v0.0.2",
		notes: [
			"Added split, plan, record, merge, verify, and version with 0/1/2 exit codes.",
			"Bounded JUnit XML and two-column report readers using exact rational sums rounded half up once per file.",
			"Atomic writes (temp file, fsync, rename) and os.Root directory confinement.",
			"Eight-process end-to-end tests covering stale caches, skipped runners, dominant files, and empty shards.",
		],
	},
	{
		version: "v0.0.1",
		date: "2026-11-20",
		summary: "Core integer-only split engine and strict timing file format.",
		url: "https://github.com/nuggocto/bunpo/releases/tag/v0.0.1",
		notes: [
			"Canonical POSIX/Windows test identifiers with collision detection, longest-first dealing, and SHA-256 split digests.",
			"Strict versioned JSON timing file (encoding/json/v2), integer half-up median over 5 samples, and pruning after 30 unseen runs.",
			"2,000-seed property tests, brute-force optimal makespan oracle verifying the 4/3 bound, and fuzzers.",
		],
	},
];
