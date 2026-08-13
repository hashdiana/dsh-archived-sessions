window.__ModuleLoader__.load({
	id: "dsh-archived-sessions",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react = require("react");
		let react_jsx_runtime = require("react/jsx-runtime");
		//#region src/client/locales.ts
		/**
		* `archivedSessions` namespace dictionaries. The zh dictionary is the key-set
		* source of truth; `en` is checked complete against it at compile time.
		* @module dsh-archived-sessions/client/locales
		*/
		/** The dictionary namespace owned by this plugin. */
		const NS = "archivedSessions";
		/** Simplified Chinese dictionary (the key-set source of truth). */
		const zh = {
			"nav": "已归档会话",
			"title": "已归档会话",
			"count": "{n} 个会话",
			"empty": "暂无已归档的会话",
			"hint": "归档的会话默认不在侧边栏显示，也无法被搜索到。当前版本暂不支持取消归档；点击条目即可重新打开会话。",
			"row.openAria": "打开会话 {title}",
			"row.running": "运行中",
			"time.justNow": "刚刚",
			"time.minute": "{n} 分钟前",
			"time.hour": "{n} 小时前",
			"time.day": "{n} 天前",
			"time.month": "{n} 个月前"
		};
		/** English dictionary, checked complete against the zh key set. */
		const en = {
			"nav": "Archived sessions",
			"title": "Archived sessions",
			"count": "{n} sessions",
			"empty": "No archived sessions yet",
			"hint": "Archived sessions are hidden from the sidebar and search. This version does not support unarchiving yet; click an entry to reopen the session.",
			"row.openAria": "Open session {title}",
			"row.running": "Running",
			"time.justNow": "just now",
			"time.minute": "{n} min ago",
			"time.hour": "{n} hr ago",
			"time.day": "{n} d ago",
			"time.month": "{n} mo ago"
		};
		//#endregion
		//#region src/client/derive.ts
		/**
		* Fold the archive set over the session list in archive order (the host's
		* durable order). Archived ids missing from the session list are skipped —
		* the list store carries every live row, so this only guards a raced unload.
		* @param workspaces - workspace list state carrying the archive set.
		* @param sessions - session list state carrying the row facts.
		* @returns renderable rows, one per archived session in archive order.
		*/
		function deriveArchivedRows(workspaces, sessions) {
			const rows = [];
			for (const id of workspaces.archivedSessionIds) {
				const summary = sessions.byId[id];
				if (summary === void 0) continue;
				rows.push({
					id,
					displayTitle: summary.displayTitle,
					workspaceTitle: workspaces.items.find((workspace) => workspace.sessionIds.includes(id))?.title,
					updatedAt: summary.updatedAt,
					running: summary.running
				});
			}
			return rows;
		}
		/**
		* Bucket an elapsed time into the coarsest display unit (clamped: a future
		* timestamp reads as "just now").
		* @param nowMs - reference instant.
		* @param thenMs - the timestamp being described.
		* @returns the unit bucket with its whole-unit count.
		*/
		function relativeAge(nowMs, thenMs) {
			const delta = Math.max(0, nowMs - thenMs);
			const minutes = Math.floor(delta / 6e4);
			if (minutes < 1) return { kind: "justNow" };
			if (minutes < 60) return {
				kind: "minute",
				n: minutes
			};
			const hours = Math.floor(minutes / 60);
			if (hours < 24) return {
				kind: "hour",
				n: hours
			};
			const days = Math.floor(hours / 24);
			if (days < 30) return {
				kind: "day",
				n: days
			};
			return {
				kind: "month",
				n: Math.floor(days / 30)
			};
		}
		//#endregion
		//#region \0dsh-css:E:\ds\dsh-archived-sessions\src\client\ArchivedSessionsSection.module.css.mjs
		const css = ".OGJN7W_section{box-sizing:border-box;flex-direction:column;gap:4px;width:100%;display:flex}.OGJN7W_header{justify-content:space-between;align-items:baseline;gap:8px;display:flex}.OGJN7W_title{color:var(--dsw-alias-label-primary);margin:0;font-size:14px;font-weight:600;line-height:22px}.OGJN7W_count{font-variant-numeric:tabular-nums;color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px}.OGJN7W_list{flex-direction:column;gap:2px;margin:8px 0 0;padding:0;list-style:none;display:flex}.OGJN7W_row{box-sizing:border-box;width:100%;color:var(--dsw-alias-label-primary);text-align:left;cursor:pointer;background:0 0;border:none;border-radius:8px;flex-direction:column;align-items:stretch;gap:2px;padding:8px 10px;display:flex}.OGJN7W_row:hover{background:var(--dsw-alias-interactive-bg-hover)}.OGJN7W_row:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:1px}.OGJN7W_rowTitle{align-items:center;gap:6px;min-width:0;display:flex}.OGJN7W_dot{background:var(--dsw-alias-label-tertiary);border-radius:50%;flex:none;width:7px;height:7px}.OGJN7W_dot[data-running]{background:var(--dsw-static-blue-450)}.OGJN7W_rowName{text-overflow:ellipsis;white-space:nowrap;min-width:0;font-size:13px;line-height:20px;overflow:hidden}.OGJN7W_runningBadge{border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary);border-radius:999px;flex:none;padding:0 6px;font-size:10px;line-height:16px}.OGJN7W_rowMeta{min-width:0;color:var(--dsw-alias-label-secondary);align-items:center;gap:8px;font-size:12px;line-height:18px;display:flex}.OGJN7W_workspace{text-overflow:ellipsis;white-space:nowrap;min-width:0;color:var(--dsw-alias-label-tertiary);overflow:hidden}.OGJN7W_time{font-variant-numeric:tabular-nums;color:var(--dsw-alias-label-tertiary);flex:none}.OGJN7W_empty{color:var(--dsw-alias-label-secondary);padding:16px 0;font-size:13px;line-height:20px}.OGJN7W_hint{border-top:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-tertiary);margin:12px 0 0;padding-top:8px;font-size:11px;line-height:16px}";
		const tagId = "dsh-archived-sessions/ArchivedSessionsSection.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-archived-sessions";
			tag.dataset.pluginCss = tagId;
			tag.textContent = css;
			document.head.appendChild(tag);
		}
		var ArchivedSessionsSection_module_css_default = {
			"section": "OGJN7W_section",
			"rowMeta": "OGJN7W_rowMeta",
			"empty": "OGJN7W_empty",
			"hint": "OGJN7W_hint",
			"rowTitle": "OGJN7W_rowTitle",
			"title": "OGJN7W_title",
			"runningBadge": "OGJN7W_runningBadge",
			"workspace": "OGJN7W_workspace",
			"header": "OGJN7W_header",
			"row": "OGJN7W_row",
			"count": "OGJN7W_count",
			"time": "OGJN7W_time",
			"list": "OGJN7W_list",
			"dot": "OGJN7W_dot",
			"rowName": "OGJN7W_rowName"
		};
		//#endregion
		//#region src/client/ArchivedSessionsSection.tsx
		/**
		* The archived-sessions settings section: registered into `settings.section`
		* as one nav entry. Lists every session in the registry-global archive set
		* (hidden from the sidebar tree by the workspace browser), with workspace,
		* last-activity time, and a running indicator; clicking a row reopens the
		* session and closes the settings panel. Data arrives through the register
		* inject face (the sessions/workspaces services) — the section owner passes
		* only `close`.
		* @module dsh-archived-sessions/client/ArchivedSessionsSection
		*/
		/**
		* Subscribe a component to a snapshot store through React's external-store
		* contract (getSnapshot/subscribe are the framework's standard pair).
		* @param store - the observable source.
		* @returns the current snapshot, re-rendering on every publish.
		*/
		function useObservable(store) {
			const subscribe = (0, react.useCallback)((listener) => store.subscribe(listener), [store]);
			const getSnapshot = (0, react.useCallback)(() => store.getSnapshot(), [store]);
			return (0, react.useSyncExternalStore)(subscribe, getSnapshot);
		}
		/** Localize a relative-age bucket through the section's translate seat. */
		function formatAge(t, age) {
			return age.kind === "justNow" ? t("time.justNow") : t(`time.${age.kind}`, { n: age.n });
		}
		/**
		* Render the archived-sessions settings page.
		* @param props - owner share plus injected sessions/workspaces faces.
		* @returns the section element tree.
		*/
		function ArchivedSessionsSection({ close, t, sessions, workspaces }) {
			const workspacesState = useObservable(workspaces.list);
			const sessionsState = useObservable(sessions.list);
			const rows = (0, react.useMemo)(() => deriveArchivedRows(workspacesState, sessionsState), [workspacesState, sessionsState]);
			const now = Date.now();
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: ArchivedSessionsSection_module_css_default.section,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: ArchivedSessionsSection_module_css_default.header,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", {
							className: ArchivedSessionsSection_module_css_default.title,
							children: t("title")
						}), rows.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: ArchivedSessionsSection_module_css_default.count,
							children: t("count", { n: rows.length })
						})]
					}),
					rows.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: ArchivedSessionsSection_module_css_default.empty,
						children: t("empty")
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("ul", {
						className: ArchivedSessionsSection_module_css_default.list,
						children: rows.map((row) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
							type: "button",
							className: ArchivedSessionsSection_module_css_default.row,
							title: row.displayTitle,
							"aria-label": t("row.openAria", { title: row.displayTitle }),
							onClick: () => {
								sessions.open(row.id);
								close();
							},
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: ArchivedSessionsSection_module_css_default.rowTitle,
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: ArchivedSessionsSection_module_css_default.dot,
										"data-running": row.running || void 0,
										"aria-hidden": "true"
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: ArchivedSessionsSection_module_css_default.rowName,
										children: row.displayTitle
									}),
									row.running && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: ArchivedSessionsSection_module_css_default.runningBadge,
										children: t("row.running")
									})
								]
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: ArchivedSessionsSection_module_css_default.rowMeta,
								children: [row.workspaceTitle !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: ArchivedSessionsSection_module_css_default.workspace,
									children: row.workspaceTitle
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: ArchivedSessionsSection_module_css_default.time,
									children: formatAge(t, relativeAge(now, row.updatedAt))
								})]
							})]
						}) }, row.id))
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: ArchivedSessionsSection_module_css_default.hint,
						children: t("hint")
					})
				]
			});
		}
		//#endregion
		//#region src/client/index.ts
		/** Required services: session/workspace data, the slot registry, and copy. */
		const inject = [
			"sessions",
			"workspaces",
			"slots",
			"locale"
		];
		/**
		* Client plugin body: register the archived-sessions settings section once
		* the section slot is declared (at runtime by ui-settings-general's General
		* entry).
		* @param ctx - client root context.
		*/
		function apply(ctx) {
			ctx.effect(() => ctx.locale.register(NS, {
				zh,
				en
			}), "dsh-archived-sessions: dictionaries");
			const t = ctx.locale.bind(NS);
			ctx.slots.inject("settings.section", () => ctx.slots.register({
				name: "settings.section",
				id: "archived-sessions",
				order: 100,
				label: () => t("nav"),
				locale: NS,
				inject: () => ({
					sessions: ctx.sessions,
					workspaces: ctx.workspaces
				})
			}, ArchivedSessionsSection));
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});

//# sourceMappingURL=client.js.map