"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// extensions/plugins/app-updater-plugin/ui.tsx
var ui_exports = {};
__export(ui_exports, {
  default: () => AppUpdaterSettingsPanel,
  slot: () => slot,
  title: () => title,
  viewId: () => viewId
});
module.exports = __toCommonJS(ui_exports);
var import_react = require("react");
var import_jsx_runtime = require("react/jsx-runtime");
var slot = "settings.section";
var viewId = "app-updater";
var title = "App Updates";
function getUpdater() {
  return window.electron?.updater;
}
function AppUpdaterSettingsPanel() {
  const [state, setState] = (0, import_react.useState)(null);
  const [feedUrl, setFeedUrl] = (0, import_react.useState)("");
  const [channel, setChannel] = (0, import_react.useState)("stable");
  const [autoDownload, setAutoDownload] = (0, import_react.useState)(true);
  const [checking, setChecking] = (0, import_react.useState)(false);
  const [msg, setMsg] = (0, import_react.useState)("");
  (0, import_react.useEffect)(() => {
    const u = getUpdater();
    if (!u) return;
    const sync = (next) => {
      setState(next);
      setFeedUrl(next.feedUrl || "");
      setChannel(next.channel || "stable");
      setAutoDownload(next.autoDownload !== false);
    };
    void u.getState().then(sync).catch(() => void 0);
    return u.onStatus(sync);
  }, []);
  const handleSave = async (patch) => {
    const u = getUpdater();
    if (!u) return;
    const next = await u.updateConfig({
      feedUrl: patch?.feedUrl ?? feedUrl,
      channel: patch?.channel ?? channel,
      autoDownload: patch?.autoDownload ?? autoDownload
    });
    setState(next);
    setMsg("Update feed configuration saved.");
  };
  const handleCheck = async () => {
    const u = getUpdater();
    if (!u) return;
    setChecking(true);
    setMsg("");
    try {
      const res = await u.checkForUpdates();
      setState(res);
      if (res.phase === "available") setMsg(`Update v${res.availableVersion} is available.`);
      else if (res.phase === "not-available") setMsg(`Ostro Cowork v${res.currentVersion} is up to date.`);
      else if (res.error) setMsg(res.error);
    } finally {
      setChecking(false);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { backgroundColor: "var(--ostro-surface, #16171c)", border: "1px solid var(--ostro-border, #282a36)", borderRadius: 12, padding: 16, display: "flex", flexDirection: "column", gap: 12, fontSize: 12, color: "var(--ostro-muted, #cbd5e1)" }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontWeight: 700, color: "var(--ostro-text, #fff)", fontSize: 13 }, children: "Desktop App Updates" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { fontSize: 11, color: "var(--ostro-muted, #94a3b8)" }, children: [
          "Current version: v",
          state?.currentVersion || "5.0.0",
          " \xB7 Status: ",
          state?.phase || "idle"
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          type: "button",
          disabled: checking,
          onClick: () => void handleCheck(),
          style: { backgroundColor: "var(--ostro-elevated, #38bdf8)", color: "#082f49", border: "none", borderRadius: 8, padding: "6px 12px", fontWeight: 700, fontSize: 11.5, cursor: checking ? "wait" : "pointer" },
          children: checking ? "Checking..." : "Check for Updates"
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "grid", gridTemplateColumns: "1fr auto", gap: 8 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "input",
        {
          type: "text",
          value: feedUrl,
          onChange: (e) => setFeedUrl(e.target.value),
          placeholder: "Release feed URL (e.g. http://localhost:3100/api/releases)",
          style: { backgroundColor: "var(--ostro-surface, #101218)", border: "1px solid var(--ostro-border, #2e313e)", borderRadius: 8, padding: "7px 10px", color: "var(--ostro-text, #fff)", fontSize: 11.5 }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "select",
        {
          value: channel,
          onChange: (e) => {
            const c = e.target.value;
            setChannel(c);
            void handleSave({ channel: c });
          },
          style: { backgroundColor: "var(--ostro-surface, #101218)", border: "1px solid var(--ostro-border, #2e313e)", borderRadius: 8, padding: "7px 10px", color: "var(--ostro-text, #fff)", fontSize: 11.5 },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "stable", children: "stable" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "beta", children: "beta" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { style: { display: "inline-flex", alignItems: "center", gap: 6, cursor: "pointer", fontSize: 11.5 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "input",
          {
            type: "checkbox",
            checked: autoDownload,
            onChange: (e) => {
              setAutoDownload(e.target.checked);
              void handleSave({ autoDownload: e.target.checked });
            }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Auto-download verified updates" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", gap: 8 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            type: "button",
            onClick: () => void handleSave(),
            style: { backgroundColor: "var(--ostro-elevated, #242632)", color: "var(--ostro-text, #e2e8f0)", border: "1px solid var(--ostro-border, #353847)", borderRadius: 8, padding: "6px 10px", fontSize: 11, cursor: "pointer" },
            children: "Save Feed"
          }
        ),
        state?.phase === "available" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            type: "button",
            onClick: () => void getUpdater()?.downloadUpdate(),
            style: { backgroundColor: "var(--ostro-surface, #10b981)", color: "#052e16", border: "none", borderRadius: 8, padding: "6px 10px", fontWeight: 700, fontSize: 11, cursor: "pointer" },
            children: [
              "Download v",
              state.availableVersion
            ]
          }
        ),
        state?.phase === "downloaded" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            type: "button",
            onClick: () => void getUpdater()?.quitAndInstall(),
            style: { backgroundColor: "var(--ostro-surface, #10b981)", color: "#052e16", border: "none", borderRadius: 8, padding: "6px 10px", fontWeight: 700, fontSize: 11, cursor: "pointer" },
            children: "Restart & Install"
          }
        )
      ] })
    ] }),
    msg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: 11, color: "#7dd3fc" }, children: msg })
  ] });
}
