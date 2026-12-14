window.__ModuleLoader__.load({ id: "@gabrielbav/dsh-plugin-session-delete", factory: (require) => {
var module = { exports: {} }; var exports = module.exports;
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
let react = require("react");
let _deepseek_ai_dsh_client_ui_primitives = require("@deepseek-ai/dsh-client-ui-primitives");
let react_jsx_runtime = require("react/jsx-runtime");
// src/client/locales.ts
/** Copy owned by the browser half, in the locales DSH ships. */
/** English dictionary and key source. */
const en = {
	"menu.deleteSession": "Delete session",
	"menu.deleteWorkspace": "Delete workspace and sessions",
	"row.delete": "Delete",
	"confirm.session.title": "Delete this session?",
	"confirm.session.desc": "“{name}” and its subagent sessions will be deleted from disk permanently. This cannot be undone.",
	"confirm.workspace.title": "Delete the workspace and its sessions?",
	"confirm.workspace.desc": "Every session in “{name}” will be deleted from disk permanently, then the workspace is removed from the list. The folder and its files are not touched. This cannot be undone.",
	"confirm.restartHint": "Sessions used since DSH started can only be deleted after DSH restarts.",
	"confirm.delete": "Delete permanently",
	"cancel": "Cancel",
	"close": "Close",
	"pending": "Deleting…",
	"untitled": "Untitled session",
	"result.sessionKept": "The session was not deleted.",
	"result.workspaceKept": "Deleted {deleted} sessions. The workspace was kept because these sessions could not be deleted:",
	"reason.running": "It is still running ({detail}) and did not stop. Try again.",
	"reason.queued": "Archived now, deleted at the next restart",
	"result.queued": "Queued",
	"result.workspaceQueued": "Deleted {deleted} sessions. {queued} more are archived now and deleted at the next restart. The workspace stays until then.",
	"confirm.unpushed": "This also deletes work that was not pushed.",
	"reason.in-use": "It is open in another DSH process, or a subagent or integration owns it. Close it there and try again.",
	"reason.restart-required": "It was used since DSH started, and this DSH cannot unload it. Restart DSH and try again.",
	"reason.subagent": "It is a subagent session. Delete its parent session instead.",
	"reason.not-found": "It no longer exists.",
	"reason.unsupported-storage": "This DSH stores sessions in a way this plugin cannot verify, so nothing was deleted.",
	"reason.failed": "Deleting it failed: {detail}",
	"error": "The request failed: {message}"
};
/** Portuguese dictionary. */
const pt = {
	"menu.deleteSession": "Excluir sessão",
	"menu.deleteWorkspace": "Excluir workspace e sessões",
	"row.delete": "Excluir",
	"confirm.session.title": "Excluir esta sessão?",
	"confirm.session.desc": "“{name}” e suas sessões de subagentes serão excluídas do disco permanentemente. Isso não pode ser desfeito.",
	"confirm.workspace.title": "Excluir o workspace e suas sessões?",
	"confirm.workspace.desc": "Todas as sessões de “{name}” serão excluídas do disco permanentemente e o workspace sairá da lista. A pasta e seus arquivos não são alterados. Isso não pode ser desfeito.",
	"confirm.restartHint": "Sessões usadas desde que o DSH iniciou só podem ser excluídas depois de reiniciar o DSH.",
	"confirm.delete": "Excluir permanentemente",
	"cancel": "Cancelar",
	"close": "Fechar",
	"pending": "Excluindo…",
	"untitled": "Sessão sem título",
	"result.sessionKept": "A sessão não foi excluída.",
	"result.workspaceKept": "{deleted} sessões excluídas. O workspace foi mantido porque estas sessões não puderam ser excluídas:",
	"reason.running": "Ainda está em execução ({detail}) e não parou. Tente de novo.",
	"reason.queued": "Arquivada agora, excluída na próxima reinicialização",
	"result.queued": "Na fila",
	"result.workspaceQueued": "{deleted} sessões excluídas. Mais {queued} estão arquivadas agora e serão excluídas na próxima reinicialização. O workspace fica até lá.",
	"confirm.unpushed": "Isto também exclui trabalho que não foi enviado (push).",
	"reason.in-use": "Está aberta em outro processo do DSH, ou pertence a um subagente ou integração. Feche-a lá e tente de novo.",
	"reason.restart-required": "Foi usada desde que o DSH iniciou e este DSH não consegue descarregá-la. Reinicie o DSH e tente de novo.",
	"reason.subagent": "É uma sessão de subagente. Exclua a sessão principal.",
	"reason.not-found": "Ela não existe mais.",
	"reason.unsupported-storage": "Este DSH guarda as sessões de um jeito que este plugin não consegue verificar, então nada foi excluído.",
	"reason.failed": "Falha ao excluir: {detail}",
	"error": "A solicitação falhou: {message}"
};
/** Simplified Chinese dictionary. */
const zh = {
	"menu.deleteSession": "删除会话",
	"menu.deleteWorkspace": "删除工作区及其会话",
	"row.delete": "删除",
	"confirm.session.title": "删除此会话？",
	"confirm.session.desc": "“{name}”及其子代理会话将从磁盘永久删除，且无法撤销。",
	"confirm.workspace.title": "删除工作区及其会话？",
	"confirm.workspace.desc": "“{name}”中的所有会话将从磁盘永久删除，随后该工作区从列表中移除。文件夹及其文件不受影响。此操作无法撤销。",
	"confirm.restartHint": "空闲会话会先卸载再删除；仍在运行的会话会先停止再删除。DSH 启动后使用过的会话现在无需重启即可删除[本地 0.2.1]。",
	"confirm.delete": "永久删除",
	"cancel": "取消",
	"close": "关闭",
	"pending": "正在删除…",
	"untitled": "未命名会话",
	"result.sessionKept": "会话未被删除。",
	"result.workspaceKept": "已删除 {deleted} 个会话。以下会话无法删除，因此保留了工作区：",
	"reason.running": "仍在运行（{detail}）且未能停止，请重试。",
	"reason.queued": "现已归档，将在下次重启时删除",
	"result.queued": "已排队",
	"result.workspaceQueued": "已删除 {deleted} 个会话。另有 {queued} 个现已归档，将在下次重启时删除。在此之前工作区会保留。",
	"confirm.unpushed": "这也会删除尚未推送的工作。",
	"reason.in-use": "它在另一个 DSH 进程中打开，或由子代理或集成持有。请在那里关闭后重试。",
	"reason.restart-required": "DSH 启动后使用过它，当前 DSH 无法卸载它。请重启 DSH 后重试。",
	"reason.subagent": "这是子代理会话，请删除其父会话。",
	"reason.not-found": "它已不存在。",
	"reason.unsupported-storage": "当前 DSH 的会话存储方式无法被本插件验证，因此未删除任何内容。",
	"reason.failed": "删除失败：{detail}",
	"error": "请求失败：{message}"
};
/** Spanish dictionary. */
const es = {
	"menu.deleteSession": "Eliminar sesión",
	"menu.deleteWorkspace": "Eliminar espacio de trabajo y sesiones",
	"row.delete": "Eliminar",
	"confirm.session.title": "¿Eliminar esta sesión?",
	"confirm.session.desc": "«{name}» y sus sesiones de subagentes se eliminarán del disco de forma permanente. No se puede deshacer.",
	"confirm.workspace.title": "¿Eliminar el espacio de trabajo y sus sesiones?",
	"confirm.workspace.desc": "Todas las sesiones de «{name}» se eliminarán del disco de forma permanente y el espacio de trabajo saldrá de la lista. La carpeta y sus archivos no se tocan. No se puede deshacer.",
	"confirm.restartHint": "Las sesiones usadas desde que se inició DSH solo pueden eliminarse después de reiniciar DSH.",
	"confirm.delete": "Eliminar definitivamente",
	"cancel": "Cancelar",
	"close": "Cerrar",
	"pending": "Eliminando…",
	"untitled": "Sesión sin título",
	"result.sessionKept": "La sesión no se eliminó.",
	"result.workspaceKept": "Se eliminaron {deleted} sesiones. El espacio de trabajo se conservó porque estas sesiones no se pudieron eliminar:",
	"reason.running": "Sigue en ejecución ({detail}) y no se detuvo. Inténtalo de nuevo.",
	"reason.queued": "Archivada ahora, eliminada en el próximo reinicio",
	"result.queued": "En cola",
	"result.workspaceQueued": "Se eliminaron {deleted} sesiones. Otras {queued} están archivadas ahora y se eliminarán en el próximo reinicio. El workspace se queda hasta entonces.",
	"confirm.unpushed": "Esto también elimina trabajo que no se ha subido (push).",
	"reason.in-use": "Está abierta en otro proceso de DSH, o la posee un subagente o una integración. Ciérrala allí e inténtalo de nuevo.",
	"reason.restart-required": "Se usó desde que se inició DSH y este DSH no puede descargarla. Reinicia DSH e inténtalo de nuevo.",
	"reason.subagent": "Es una sesión de subagente. Elimina su sesión principal.",
	"reason.not-found": "Ya no existe.",
	"reason.unsupported-storage": "Este DSH guarda las sesiones de una forma que este plugin no puede verificar, así que no se eliminó nada.",
	"reason.failed": "No se pudo eliminar: {detail}",
	"error": "La solicitud falló: {message}"
};
/** French dictionary. */
const fr = {
	"menu.deleteSession": "Supprimer la session",
	"menu.deleteWorkspace": "Supprimer l’espace de travail et ses sessions",
	"row.delete": "Supprimer",
	"confirm.session.title": "Supprimer cette session ?",
	"confirm.session.desc": "« {name} » et ses sessions de sous-agents seront supprimées définitivement du disque. Cette action est irréversible.",
	"confirm.workspace.title": "Supprimer l’espace de travail et ses sessions ?",
	"confirm.workspace.desc": "Toutes les sessions de « {name} » seront supprimées définitivement du disque, puis l’espace de travail sera retiré de la liste. Le dossier et ses fichiers ne sont pas modifiés. Cette action est irréversible.",
	"confirm.restartHint": "Les sessions utilisées depuis le démarrage de DSH ne peuvent être supprimées qu’après un redémarrage de DSH.",
	"confirm.delete": "Supprimer définitivement",
	"cancel": "Annuler",
	"close": "Fermer",
	"pending": "Suppression…",
	"untitled": "Session sans titre",
	"result.sessionKept": "La session n’a pas été supprimée.",
	"result.workspaceKept": "{deleted} sessions supprimées. L’espace de travail a été conservé car ces sessions n’ont pas pu être supprimées :",
	"reason.running": "Elle est encore en cours ({detail}) et ne s’est pas arrêtée. Réessayez.",
	"reason.queued": "Archivée maintenant, supprimée au prochain redémarrage",
	"result.queued": "En attente",
	"result.workspaceQueued": "{deleted} sessions supprimées. {queued} autres sont archivées maintenant et seront supprimées au prochain redémarrage. L’espace de travail reste jusque-là.",
	"confirm.unpushed": "Cela supprime aussi le travail qui n’a pas été poussé (push).",
	"reason.in-use": "Elle est ouverte dans un autre processus DSH, ou un sous-agent ou une intégration la détient. Fermez-la là-bas et réessayez.",
	"reason.restart-required": "Elle a été utilisée depuis le démarrage de DSH et ce DSH ne peut pas la décharger. Redémarrez DSH et réessayez.",
	"reason.subagent": "C’est une session de sous-agent. Supprimez plutôt sa session parente.",
	"reason.not-found": "Elle n’existe plus.",
	"reason.unsupported-storage": "Ce DSH stocke les sessions d’une façon que ce plugin ne peut pas vérifier : rien n’a été supprimé.",
	"reason.failed": "La suppression a échoué : {detail}",
	"error": "La requête a échoué : {message}"
};
/** German dictionary. */
const de = {
	"menu.deleteSession": "Sitzung löschen",
	"menu.deleteWorkspace": "Arbeitsbereich und Sitzungen löschen",
	"row.delete": "Löschen",
	"confirm.session.title": "Diese Sitzung löschen?",
	"confirm.session.desc": "„{name}“ und ihre Subagent-Sitzungen werden dauerhaft von der Festplatte gelöscht. Das kann nicht rückgängig gemacht werden.",
	"confirm.workspace.title": "Arbeitsbereich und seine Sitzungen löschen?",
	"confirm.workspace.desc": "Alle Sitzungen in „{name}“ werden dauerhaft von der Festplatte gelöscht, danach wird der Arbeitsbereich aus der Liste entfernt. Der Ordner und seine Dateien bleiben unberührt. Das kann nicht rückgängig gemacht werden.",
	"confirm.restartHint": "Sitzungen, die seit dem Start von DSH verwendet wurden, können erst nach einem Neustart von DSH gelöscht werden.",
	"confirm.delete": "Endgültig löschen",
	"cancel": "Abbrechen",
	"close": "Schließen",
	"pending": "Wird gelöscht…",
	"untitled": "Unbenannte Sitzung",
	"result.sessionKept": "Die Sitzung wurde nicht gelöscht.",
	"result.workspaceKept": "{deleted} Sitzungen gelöscht. Der Arbeitsbereich wurde behalten, weil diese Sitzungen nicht gelöscht werden konnten:",
	"reason.running": "Sie läuft noch ({detail}) und hat nicht angehalten. Versuche es erneut.",
	"reason.queued": "Jetzt archiviert, beim nächsten Neustart gelöscht",
	"result.queued": "In Warteschlange",
	"result.workspaceQueued": "{deleted} Sitzungen gelöscht. {queued} weitere sind jetzt archiviert und werden beim nächsten Neustart gelöscht. Der Workspace bleibt bis dahin.",
	"confirm.unpushed": "Dies löscht auch Arbeit, die nicht gepusht wurde.",
	"reason.in-use": "Sie ist in einem anderen DSH-Prozess geöffnet, oder ein Subagent oder eine Integration besitzt sie. Schließe sie dort und versuche es erneut.",
	"reason.restart-required": "Sie wurde seit dem Start von DSH verwendet, und dieses DSH kann sie nicht entladen. Starte DSH neu und versuche es erneut.",
	"reason.subagent": "Das ist eine Subagent-Sitzung. Lösche stattdessen die übergeordnete Sitzung.",
	"reason.not-found": "Sie existiert nicht mehr.",
	"reason.unsupported-storage": "Dieses DSH speichert Sitzungen auf eine Weise, die dieses Plugin nicht prüfen kann, daher wurde nichts gelöscht.",
	"reason.failed": "Löschen fehlgeschlagen: {detail}",
	"error": "Die Anfrage ist fehlgeschlagen: {message}"
};
/** Japanese dictionary. */
const ja = {
	"menu.deleteSession": "セッションを削除",
	"menu.deleteWorkspace": "ワークスペースとセッションを削除",
	"row.delete": "削除",
	"confirm.session.title": "このセッションを削除しますか？",
	"confirm.session.desc": "「{name}」とそのサブエージェントのセッションがディスクから完全に削除されます。元に戻せません。",
	"confirm.workspace.title": "ワークスペースとそのセッションを削除しますか？",
	"confirm.workspace.desc": "「{name}」のすべてのセッションがディスクから完全に削除され、ワークスペースは一覧から外れます。フォルダとファイルは変更されません。元に戻せません。",
	"confirm.restartHint": "DSH の起動後に使用したセッションは、DSH を再起動した後でないと削除できません。",
	"confirm.delete": "完全に削除",
	"cancel": "キャンセル",
	"close": "閉じる",
	"pending": "削除中…",
	"untitled": "無題のセッション",
	"result.sessionKept": "セッションは削除されませんでした。",
	"result.workspaceKept": "{deleted} 件のセッションを削除しました。次のセッションを削除できなかったため、ワークスペースは残しました：",
	"reason.running": "まだ実行中で（{detail}）、停止しませんでした。もう一度お試しください。",
	"reason.queued": "今はアーカイブ済み。次の再起動時に削除されます",
	"result.queued": "待機中",
	"result.workspaceQueued": "{deleted} 件のセッションを削除しました。さらに {queued} 件は今はアーカイブ済みで、次の再起動時に削除されます。それまでワークスペースは残ります。",
	"confirm.unpushed": "プッシュされていない作業も削除されます。",
	"reason.in-use": "別の DSH プロセスで開かれているか、サブエージェントや連携機能が保持しています。そちらで閉じてから再試行してください。",
	"reason.restart-required": "DSH の起動後に使用されたため、この DSH ではアンロードできません。DSH を再起動してから再試行してください。",
	"reason.subagent": "サブエージェントのセッションです。親セッションを削除してください。",
	"reason.not-found": "すでに存在しません。",
	"reason.unsupported-storage": "この DSH のセッション保存方式はこのプラグインで検証できないため、何も削除していません。",
	"reason.failed": "削除に失敗しました：{detail}",
	"error": "リクエストに失敗しました：{message}"
};
/** Russian dictionary. */
const ru = {
	"menu.deleteSession": "Удалить сеанс",
	"menu.deleteWorkspace": "Удалить рабочую область и сеансы",
	"row.delete": "Удалить",
	"confirm.session.title": "Удалить этот сеанс?",
	"confirm.session.desc": "«{name}» и сеансы его субагентов будут навсегда удалены с диска. Это нельзя отменить.",
	"confirm.workspace.title": "Удалить рабочую область и её сеансы?",
	"confirm.workspace.desc": "Все сеансы в «{name}» будут навсегда удалены с диска, затем рабочая область исчезнет из списка. Папка и её файлы не затрагиваются. Это нельзя отменить.",
	"confirm.restartHint": "Сеансы, использованные после запуска DSH, можно удалить только после перезапуска DSH.",
	"confirm.delete": "Удалить навсегда",
	"cancel": "Отмена",
	"close": "Закрыть",
	"pending": "Удаление…",
	"untitled": "Сеанс без названия",
	"result.sessionKept": "Сеанс не удалён.",
	"result.workspaceKept": "Удалено сеансов: {deleted}. Рабочая область сохранена, потому что эти сеансы удалить не удалось:",
	"reason.running": "Он ещё выполняется ({detail}) и не остановился. Повторите попытку.",
	"reason.queued": "Сейчас в архиве, будет удалён при следующем перезапуске",
	"result.queued": "В очереди",
	"result.workspaceQueued": "Удалено сессий: {deleted}. Ещё {queued} сейчас в архиве и будут удалены при следующем перезапуске. Рабочее пространство останется до тех пор.",
	"confirm.unpushed": "Это также удалит работу, которая не была отправлена (push).",
	"reason.in-use": "Он открыт в другом процессе DSH или принадлежит субагенту или интеграции. Закройте его там и повторите попытку.",
	"reason.restart-required": "Он использовался после запуска DSH, и этот DSH не может его выгрузить. Перезапустите DSH и повторите попытку.",
	"reason.subagent": "Это сеанс субагента. Удалите родительский сеанс.",
	"reason.not-found": "Его больше нет.",
	"reason.unsupported-storage": "Этот DSH хранит сеансы так, что плагин не может это проверить, поэтому ничего не удалено.",
	"reason.failed": "Не удалось удалить: {detail}",
	"error": "Запрос не выполнен: {message}"
};
// src/client/rpc.ts
/** A Host answer the caller shows as an error message. */
var SessionDeleteRequestError = class extends Error {};
/**
* Bind the endpoints to the page connection.
* @param ctx Client context.
* @returns The endpoint calls; each rejects with {@link SessionDeleteRequestError} on a Host refusal.
*/
function sessionDeleteApi(ctx) {
	const call = async (endpoint, payload) => {
		const result = await ctx.connection.rpc.call("/api", `sessionDelete.${endpoint}`, payload);
		if (!result.ok) throw new SessionDeleteRequestError(result.error.message);
		return result.value;
	};
	return {
		capabilities: () => call("capabilities", {}),
		deleteSession: (sessionId) => call("deleteSession", { sessionId }),
		deleteWorkspace: (workspaceId) => call("deleteWorkspace", { workspaceId })
	};
}
// src/client/store.ts
/**
* Create one store.
* @param initial First value.
* @returns The store.
*/
function createStore(initial) {
	let value = initial;
	const listeners = /* @__PURE__ */ new Set();
	return {
		get: () => value,
		set: (next) => {
			if (Object.is(next, value)) return;
			value = next;
			for (const listener of [...listeners]) listener();
		},
		subscribe: (listener) => {
			listeners.add(listener);
			return () => {
				listeners.delete(listener);
			};
		}
	};
}
// src/client/styles.ts
/** Styles for the row button and dialog body; colors come from the DSH design tokens. */
const STYLES = `
.dsh-session-delete-row {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  margin: -4px;
  border: none;
  border-radius: var(--dsw-radius-xs);
  padding: 0;
  background: transparent;
  cursor: pointer;
  color: var(--dsw-alias-label-tertiary);
}
.dsh-session-delete-row:focus-visible { outline-offset: -2px; }
@media (hover: hover) {
  .dsh-session-delete-row:hover { color: var(--dsw-alias-state-error-primary); }
}
.dsh-session-delete-danger:not(:disabled) { color: var(--dsw-alias-state-error-primary); }
.dsh-session-delete-note { margin: 0 0 8px; font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-secondary); }
.dsh-session-delete-error { margin: 0 0 8px; font-size: 12px; line-height: 18px; color: var(--dsw-alias-state-error-primary); }
.dsh-session-delete-kept { margin: 0 0 8px; padding-left: 18px; font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-secondary); }
.dsh-session-delete-kept code { font-size: 11px; }
`;
// src/client/unpushed.ts
/** Ask the stack's plugin whether a session's code folder holds work that was not pushed. */
/** The address the stack offers; a harness without the stack's plugin answers 404. */
const UNPUSHED_PATH = "/agentic-stack-assets/code/unpushed";
/** How long the dialog waits for the answer; the stack itself answers within 5 seconds. */
const WAIT_MS = 6e3;
/**
* @param sessionId Session the dialog is about.
* @param ask The page's `fetch`, or a test's own.
* @returns true only when the stack answered `warn: true`; any other answer or failure is false.
*/
async function hasUnpushedWork(sessionId, ask = (...args) => fetch(...args)) {
	const abort = new AbortController();
	const timer = setTimeout(() => {
		abort.abort();
	}, WAIT_MS);
	try {
		const response = await ask(`${UNPUSHED_PATH}?session=${encodeURIComponent(sessionId)}`, {
			credentials: "same-origin",
			signal: abort.signal
		});
		if (!response.ok) return false;
		const body = await response.json();
		return typeof body === "object" && body !== null && body.warn === true;
	} catch (error) {
		return false;
	} finally {
		clearTimeout(timer);
	}
}
// src/client/ui.tsx
/** The row button, the confirmation dialog, and the watcher that leaves a deleted open conversation. */
/**
* Hover button on a Session row: opens the delete confirmation.
* @param props Row identity, title and translate function.
* @returns The icon button.
*/
function RowButton({ sessionId, displayTitle, t, shared }) {
	return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Tooltip, {
		label: t("row.delete"),
		side: "bottom",
		align: "end",
		delayMs: 500,
		portal: true,
		children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
			type: "button",
			className: "dsh-session-delete-row",
			"aria-label": t("menu.deleteSession"),
			onClick: () => {
				shared.request.set({
					kind: "session",
					sessionId,
					title: displayTitle || t("untitled")
				});
			},
			children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconTrashOutlineRegular, { size: 14 })
		})
	});
}
/**
* The `shell.overlay` entry: the open confirmation, or nothing.
* @param props Translate function and shared state.
* @returns The dialog, or null.
*/
function DeleteDialog({ t, shared }) {
	const request = (0, react.useSyncExternalStore)(shared.request.subscribe, shared.request.get);
	if (request === null) return null;
	const key = request.kind === "session" ? `s:${request.sessionId}` : `w:${request.workspaceId}`;
	return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DeleteForm, {
		request,
		t,
		shared
	}, key);
}
function keptLine(kept, t) {
	return t(`reason.${kept.reason}`, { detail: kept.detail ?? "" });
}
function DeleteForm({ request, t, shared }) {
	const capabilities = (0, react.useSyncExternalStore)(shared.capabilities.subscribe, shared.capabilities.get);
	const [pending, setPending] = (0, react.useState)(false);
	const [error, setError] = (0, react.useState)(null);
	const [report, setReport] = (0, react.useState)(null);
	const [unpushed, setUnpushed] = (0, react.useState)(false);
	const sessionId = request.kind === "session" ? request.sessionId : null;
	(0, react.useEffect)(() => {
		if (sessionId === null) return void 0;
		let live = true;
		hasUnpushedWork(sessionId).then((warn) => {
			if (live) setUnpushed(warn);
		});
		return () => {
			live = false;
		};
	}, [sessionId]);
	const close = () => {
		if (!pending) shared.request.set(null);
	};
	const confirm = () => {
		setPending(true);
		setError(null);
		(request.kind === "session" ? shared.api.deleteSession(request.sessionId) : shared.api.deleteWorkspace(request.workspaceId)).then((result) => {
			setPending(false);
			if (result.deleted.length > 0) shared.deleted.set(/* @__PURE__ */ new Set([...shared.deleted.get(), ...result.deleted]));
			if (request.kind === "session" ? result.kept.length === 0 : result.workspaceDeleted === true) shared.request.set(null);
			else setReport(result);
		}, (reason) => {
			setPending(false);
			setError(t("error", { message: reason instanceof Error ? reason.message : String(reason) }));
		});
	};
	const session = request.kind === "session";
	const title = t(session ? "confirm.session.title" : "confirm.workspace.title");
	const description = t(session ? "confirm.session.desc" : "confirm.workspace.desc", { name: request.title });
	const queued = report !== null && report.kept.length > 0 && report.kept.every((kept) => kept.reason === "queued");
	const footer = report === null ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
		variant: "outline",
		disabled: pending,
		onClick: close,
		children: t("cancel")
	}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
		variant: "outline",
		className: "dsh-session-delete-danger",
		disabled: pending,
		onClick: confirm,
		children: t("confirm.delete")
	})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
		variant: "outline",
		onClick: close,
		children: t("close")
	});
	return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_deepseek_ai_dsh_client_ui_primitives.Modal, {
		open: true,
		onClose: close,
		closeLabel: t("close"),
		tone: "warning",
		title,
		description,
		footer,
		children: [
			capabilities?.releaseIdle === false && report === null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
				className: "dsh-session-delete-note",
				children: t("confirm.restartHint")
			}),
			unpushed && report === null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
				className: "dsh-session-delete-error",
				children: t("confirm.unpushed")
			}),
			pending && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
				className: "dsh-session-delete-note",
				role: "status",
				children: t("pending")
			}),
			error !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
				className: "dsh-session-delete-error",
				role: "alert",
				children: error
			}),
			queued && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				role: "status",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: "dsh-session-delete-note",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: t("result.queued") })
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: "dsh-session-delete-note",
					children: session ? t("reason.queued") : t("result.workspaceQueued", {
						deleted: String(report.deleted.length),
						queued: String(report.kept.length)
					})
				})]
			}),
			report !== null && !queued && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				role: "alert",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: "dsh-session-delete-error",
					children: session ? t("result.sessionKept") : t("result.workspaceKept", { deleted: String(report.deleted.length) })
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("ul", {
					className: "dsh-session-delete-kept",
					children: report.kept.map((kept) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("li", { children: session ? keptLine(kept, t) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: kept.sessionId }),
						" ",
						keptLine(kept, t)
					] }) }, kept.sessionId))
				})]
			})
		]
	});
}
/**
* Conversation header entry that renders nothing: when the shown Session was deleted from this page, it opens a
* new conversation instead.
* @param props The conversation's Session and shared state.
* @returns null.
*/
function LeaveDeleted({ sessionId, shared }) {
	const gone = (0, react.useSyncExternalStore)(shared.deleted.subscribe, shared.deleted.get).has(sessionId);
	(0, react.useEffect)(() => {
		if (gone) shared.leave();
	}, [gone, shared]);
	return null;
}
// src/client/index.ts
/**
* Session delete, browser half: a "Delete session" item in every Session menu and a trash button beside the archive
* button on hover, a "Delete workspace and sessions" item in every Workspace menu, the confirmation dialog, and a
* conversation watcher that leaves a Session once it is deleted.
*/
/** Services the contribution uses; `connection` carries the Host routes. */
const inject = [
	"slots",
	"locale",
	"connection",
	"contextMenus",
	"uiWorkspace"
];
/** Dictionary namespace. */
const NS = "sessionDelete";
/** The package name, which marks the injected style element. */
const PACKAGE = "dsh-plugin-session-delete";
/**
* Register the dictionaries, styles, menu items and slot entries.
* @param ctx - client plugin context.
*/
function apply(ctx) {
	ctx.effect(() => ctx.locale.register(NS, {
		en,
		zh,
		ja,
		es,
		fr,
		de,
		ru,
		pt
	}), "session-delete: locale");
	ctx.effect(() => {
		const style = document.createElement("style");
		style.dataset.plugin = PACKAGE;
		style.textContent = STYLES;
		document.head.appendChild(style);
		return () => {
			style.remove();
		};
	}, "session-delete: styles");
	const api = sessionDeleteApi(ctx);
	const shared = {
		api,
		request: createStore(null),
		deleted: createStore(/* @__PURE__ */ new Set()),
		capabilities: createStore(null),
		leave: () => {
			ctx.uiWorkspace.startSession();
		}
	};
	let live = true;
	ctx.effect(() => () => {
		live = false;
		shared.request.set(null);
	}, "session-delete: dialog state");
	api.capabilities().then((value) => {
		if (live) shared.capabilities.set(value);
	}, () => {});
	const t = ctx.locale.bind(NS);
	ctx.effect(() => ctx.contextMenus.register({
		id: "sessionDelete.session",
		target: "session",
		order: 650,
		observe: () => [ctx.locale],
		resolve: ({ sessionId, displayTitle }) => [{
			id: "delete",
			label: t("menu.deleteSession"),
			icon: { key: "workspace.delete" },
			danger: true,
			afterContent: true,
			run: () => {
				shared.request.set({
					kind: "session",
					sessionId,
					title: displayTitle || t("untitled")
				});
			}
		}]
	}), "session-delete: session menu");
	ctx.effect(() => ctx.contextMenus.register({
		id: "sessionDelete.workspace",
		target: "workspace",
		order: 310,
		observe: () => [ctx.locale],
		resolve: ({ workspaceId, displayTitle }) => [{
			id: "delete-with-sessions",
			label: t("menu.deleteWorkspace"),
			icon: { key: "workspace.delete" },
			danger: true,
			run: () => {
				shared.request.set({
					kind: "workspace",
					workspaceId,
					title: displayTitle
				});
			}
		}]
	}), "session-delete: workspace menu");
	ctx.slots.inject("sidebar.workspaces.session.row.action", () => ctx.slots.register({
		name: "sidebar.workspaces.session.row.action",
		id: "session-delete",
		order: 110,
		locale: NS
	}, (props) => (0, react.createElement)(RowButton, {
		...props,
		shared
	})));
	ctx.slots.inject("shell.overlay", () => ctx.slots.register({
		name: "shell.overlay",
		id: "session-delete.dialog",
		locale: NS
	}, ({ t: bound }) => (0, react.createElement)(DeleteDialog, {
		t: bound,
		shared
	})));
	ctx.slots.inject("conversation.session.header.utilities", () => ctx.slots.register({
		name: "conversation.session.header.utilities",
		id: "session-delete.leave",
		order: 1e4
	}, ({ sessionId }) => (0, react.createElement)(LeaveDeleted, {
		sessionId,
		shared
	})));
}
exports.apply = apply;
exports.inject = inject;

return module.exports; } });
