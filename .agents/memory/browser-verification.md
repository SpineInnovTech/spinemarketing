---
name: Browser verification environment
description: Browser testing fallback when the platform testing callback is unavailable
---

The platform testing subagent rejected the `testing` configuration kind during the migration. Direct Playwright tests with system Chromium were usable instead.

**Why:** Downloaded Playwright Chromium could not start on this Nix environment because its shared libraries were missing. System Chromium supplied through the package tooling worked.

**How to apply:** If the testing helper is unavailable again, use the project's browser checks and system Chromium rather than repeatedly trying the unavailable helper or installing Linux packages through apt.
