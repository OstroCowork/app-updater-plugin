# App Auto-Updater (`app-updater-plugin`)

[![License: Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](./package.json)
[![Version: v1.0.0](https://img.shields.io/badge/Version-v1.0.0-brightgreen.svg)](./CHANGELOG.md)
[![Type: plugins](https://img.shields.io/badge/Type-plugins-purple.svg)](./package.json)
[![Category: App Updates](https://img.shields.io/badge/Category-App%20Updates-informational.svg)](./package.json)
[![Marketplace](https://img.shields.io/badge/Marketplace-Ostro%20Cowork-orange.svg)](https://marketplace.ostrojs.com/plugins/app-updater-plugin)
[![Team: @OstroCowork/plugins](https://img.shields.io/badge/Team-%40OstroCowork%2Fplugins-181717.svg?logo=github)](https://github.com/orgs/OstroCowork/teams/plugins)

> Manages release feed URL, update channels (`stable`/`beta`), download progress, and one-click install for Ostro Cowork desktop releases.

---

## Overview & Features

`app-updater-plugin` is an official optional plugin (`audience: "system_only"`, `publisherTier: "official_optional"`, `removable: true`) providing a dedicated Settings UI panel backed by Electron's `window.electron.updater` preload bridge.

### Real Features (from Source)
- **Live Updater State & Event Subscription (`ui.tsx`)**: Reads initial state via `window.electron.updater.getState()` and subscribes to real-time status events via `onStatus` (`currentVersion`, `availableVersion`, `phase`, `percent`, `feedUrl`, `channel`, `autoDownload`, `error`).
- **Feed & Channel Configuration**: Allows setting custom release feed URLs, toggling between `stable` and `beta` channels, and enabling/disabling `autoDownload` via `updateConfig(...)`.
- **Interactive Release Lifecycle**:
  - **Check for Updates**: Triggers `checkForUpdates()` and surfaces availability or up-to-date status messages.
  - **Download Update**: Displays a `Download v<availableVersion>` action calling `downloadUpdate()` when `phase === 'available'`.
  - **Restart & Install**: Displays a `Restart & Install` action calling `quitAndInstall()` when `phase === 'downloaded'`.

---

## Architecture & Files

| File | Purpose |
| :--- | :--- |
| [`package.json`](./package.json) | Manifest declaring `settings.section` view (`app-updater`), optional `settingsMenu`, `ui.settings` permission, and `ostroCowork: "^5.0.0"` engine. |
| [`extension.js`](./extension.js) | Minimal Node lifecycle entrypoint (`activate`, `deactivate`, `getManifest`). |
| [`ui.tsx`](./ui.tsx) | React `AppUpdaterSettingsPanel` (`settings.section` / `app-updater`) wired to `window.electron.updater`. |
| [`ui.js`](./ui.js) | Compiled CommonJS UI bundle loaded by the renderer. |
| [`README.md`](./README.md) | Plugin documentation. |
| [`CHANGELOG.md`](./CHANGELOG.md) | Version `1.0.0` baseline changelog. |

---

## Contributed Slots, Settings Menu & Commands

| Contribution Type | Identifier / Slot | Details |
| :--- | :--- | :--- |
| **View (`ui.tsx` default)** | `settings.section` (`app-updater`) | `AppUpdaterSettingsPanel` — **App Updates** configuration & update controls. |
| **Settings Menu** | `App Updates` | `enabled: false`, `optional: true`, `icon: "sparkles"`, `order: 99`. |
| **Tray / Right Section** | `false` / `false` | Not contributed. |
| **Commands** | *None* | Communicates directly with `window.electron.updater` host bridge. |

---

## Permissions & Database Schema

- **Permissions (`package.json`)**: `ui.settings`
- **Governance**: `audience: "system_only"`, `publisherTier: "official_optional"`, `trustStatus: "verified_official"`, `removable: true`
- **Engines & OS**: `ostroCowork: "^5.0.0"` · `darwin`, `win32`, `linux`
- **Database Schema**: None. No `migrations/` directory; update settings and state are managed by the Electron host updater bridge.

---

## Configuration

This plugin does not declare a `settingsSchema` in `package.json`; `feedUrl`, `channel` (`stable` | `beta`), and `autoDownload` are persisted through `window.electron.updater.updateConfig(...)`.

---

## Installation & Copyright

Install via Ostro Cowork deep link:

```text
ostro-cowork://install?type=plugins&slug=app-updater-plugin&repo=https://github.com/OstroCowork/app-updater-plugin
```

- **Marketplace**: [https://marketplace.ostrojs.com/plugins/app-updater-plugin](https://marketplace.ostrojs.com/plugins/app-updater-plugin)
- **Repository**: [https://github.com/OstroCowork/app-updater-plugin](https://github.com/OstroCowork/app-updater-plugin)

Copyright © 2026 Amar Kumar Singh (OstroJS / Ostro Cowork) — Apache-2.0
