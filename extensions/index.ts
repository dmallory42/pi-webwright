import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

function usage(command: string): string {
	return `Usage: /${command} <web task>`;
}

function taskMessage(mode: "run" | "craft", task: string): string {
	const modeLine =
		mode === "craft"
			? "Use Webwright CLI tool mode. Produce a parameterized, reusable final_script.py with argparse defaults from this task."
			: "Use Webwright default one-shot mode. Produce a final_script.py for the literal task values.";

	return [
		"Use the webwright skill for this browser automation task.",
		modeLine,
		"Follow the Webwright workspace contract: plan.md, exploratory Playwright scripts, final_runs/run_<id>/, screenshots, final_script_log.txt, and strict self-verification before reporting done.",
		"",
		`Task: ${task}`,
	].join("\n");
}

export default function piWebwright(pi: ExtensionAPI) {
	pi.registerCommand("webwright", {
		description: "Show pi-webwright commands and setup notes",
		handler: async (_args, ctx) => {
			ctx.ui.notify(
				[
					"pi-webwright commands:",
					"/webwright:run <task> - solve a web task with a one-shot rerunnable Playwright script",
					"/webwright:craft <task> - create a parameterized reusable CLI script",
					"Prerequisite: python3 -m pip install playwright && python3 -m playwright install firefox",
				].join("\n"),
				"info",
			);
		},
	});

	pi.registerCommand("webwright:run", {
		description: "Run Webwright one-shot mode for a browser automation task",
		handler: async (args, ctx) => {
			const task = args.trim();
			if (!task) {
				ctx.ui.notify(usage("webwright:run"), "warning");
				return;
			}
			if (!ctx.isIdle()) {
				ctx.ui.notify("Agent is busy. Try again when the current turn finishes.", "warning");
				return;
			}
			pi.sendUserMessage(taskMessage("run", task));
		},
	});

	pi.registerCommand("webwright:craft", {
		description: "Craft a reusable Webwright CLI script for a browser automation task",
		handler: async (args, ctx) => {
			const task = args.trim();
			if (!task) {
				ctx.ui.notify(usage("webwright:craft"), "warning");
				return;
			}
			if (!ctx.isIdle()) {
				ctx.ui.notify("Agent is busy. Try again when the current turn finishes.", "warning");
				return;
			}
			pi.sendUserMessage(taskMessage("craft", task));
		},
	});
}
