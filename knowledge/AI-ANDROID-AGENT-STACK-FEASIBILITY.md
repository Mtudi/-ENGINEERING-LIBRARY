# Android-Only AI Agent Stack: OpenClaw, Hermes, and MausBot

- **Category:** AI / LIB / RES
- **Status:** Experimental
- **Evidence:** PARTIALLY VERIFIED
- **Created:** 2026-12-10
- **Last verified:** 2026-12-10
- **Target environment:** Android-only, zero-budget, no root
- **Known user device:** Realme 6 Pro, Android 11 (device architecture and free storage not yet measured)

## Problem or question

Can OpenClaw, Hermes, and MausBot form a practical AI-agent engineering team when the only available execution device is an Android phone and the budget is zero?

## Executive conclusion

Do not assume the three tools are interchangeable or that all can run natively on Android.

- **Hermes:** The strongest candidate to investigate first for a phone-local CLI workflow through Termux. However, the documented Termux installation path was reported as unstable/Canary at the time of this review. Treat this as a blocker until the current official installation documentation and package status are rechecked.
- **OpenClaw:** Primarily an assistant/gateway system. Its Android companion app is a node/client and does not by itself host the Gateway. A complete deployment therefore needs a separately running Gateway, potentially on the phone only if the current runtime requirements can be met and tested.
- **MausBot:** Primarily a desktop workspace/orchestrator. Official desktop targets include desktop operating systems; no supported native Android-only runtime for its full orchestration engine was established in this review. A companion app is not equivalent to hosting the desktop engine.

**Recommended sequence:** inspect the phone and Termux first; test Hermes only after confirming a supported installation path; assess OpenClaw Gateway separately; defer full MausBot deployment unless a supported computer becomes available.

## Roles and overlap

| Tool | Primary role | Android-only assessment |
|---|---|---|
| Hermes | Autonomous agent framework with tools, memory, and skill workflows | Candidate for Termux investigation; installation stability must be confirmed |
| OpenClaw | Assistant, Gateway, messaging/channel integration, tools | Companion app alone is insufficient; Gateway hosting is the key constraint |
| MausBot | Desktop agent workspace and multi-bot orchestration | Full desktop engine not established as Android-compatible |

These roles overlap. Running all three may add operational complexity without providing enough additional capability on a single phone. Start with one viable agent and add orchestration only when a demonstrated need exists.

## Zero-budget constraints

- Open-source software does not guarantee free model inference.
- API providers may charge, enforce quotas, or require payment details.
- Prefer a genuinely free provider or a local model only after measuring device RAM, storage, thermals, and performance.
- Do not enter payment details or enable paid usage during this lab.
- Do not use a VPS unless its cost is explicitly approved; this plan assumes none.

## Safe first-stage device audit

Install Termux only from a trusted official distribution source. Avoid mixing Termux and plugin apps from different signing sources.

Run these read-only commands inside Termux:

```sh
echo "=== MATUDI DEVICE AUDIT ==="
uname -m
getprop ro.product.model
getprop ro.build.version.release
getprop ro.build.version.sdk
df -h "$HOME"
termux-info
```

Record the output before installing agent dependencies. Confirm ARM architecture, Android/API level, available storage, and Termux repository health.

## Security boundaries

- No root access.
- Do not expose a local Gateway to public networks during initial testing.
- Do not connect WhatsApp, Telegram, email, or other inbound channels before authentication and access controls are understood.
- Treat incoming messages, downloaded skills, scripts, and tool outputs as untrusted.
- Inspect install scripts and requested permissions before execution.
- Keep API keys out of Git, screenshots, chat transcripts, and shell history where possible.
- Use least privilege; do not grant filesystem, accessibility, notification, or device-control permissions unless required and understood.
- No autonomous shell execution or destructive actions without explicit approval.

## Verification plan

1. **Device baseline:** collect the read-only audit output; confirm architecture, Android version, free storage, and Termux version.
2. **Termux health:** update package metadata and confirm basic shell/Python/Node availability only after reviewing the package commands.
3. **Hermes:** recheck official installation instructions and supported Termux status; install only through the documented route; test a harmless local prompt and inspect logs/resource use.
4. **OpenClaw:** identify the minimum supported Gateway runtime; test loopback-only access first; verify authentication and Android companion pairing separately.
5. **MausBot:** verify official Android support versus companion-only behavior; do not treat a remote desktop UI or companion as a locally hosted orchestrator.
6. **Resource test:** measure idle and active RAM, CPU load, storage growth, battery drain, and thermal behavior before any extended run.
7. **Decision gate:** retain only tools that run reliably, meet zero-cost constraints, and provide distinct value.

## Verification record

- **What was checked:** project documentation and platform-role descriptions at a high level.
- **What was not checked:** installation or execution on the user's phone; Termux compatibility on the exact device; live model inference; Gateway pairing; MausBot orchestration; performance, battery, or thermal measurements.
- **Current status:** PARTIALLY VERIFIED — feasibility assessment only, not an implementation or successful device test.

## References

Recheck these official sources before installation because compatibility and release status can change:

- OpenClaw: https://github.com/openclaw/openclaw
- Hermes Agent: https://github.com/NousResearch/hermes-agent
- Hermes documentation: https://hermesagent.nousresearch.com/
- OpenMausBot: https://openmausbot.com/
- Termux: https://github.com/termux/termux-app

## Reuse notes

For future Android-only agent projects, use this decision order:

1. Verify device and terminal environment.
2. Verify official platform support, not just the existence of a companion app.
3. Separate agent runtime, Gateway, and orchestration responsibilities.
4. Prove one local workflow before adding more agents.
5. Validate cost, security, resource use, and recovery before calling the setup usable.
