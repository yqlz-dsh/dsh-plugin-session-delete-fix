import { lstat, readdir, realpath, rm } from "node:fs/promises";
import { basename, dirname, isAbsolute, relative, resolve, sep } from "node:path";
// src/host/delete.ts
/**
* Permanent Session deletion. One Session is deleted with its subagent sessions, only when none of them runs work
* and every log can be opened for writing, which proves no other owner or DSH process writes it. The folders are
* removed only after each one is verified to be a Session folder directly under the JSONL root; the Workspace
* registry is cleaned afterwards and Clients are told the Session is gone.
*/
/** A Session that cannot be deleted now. */
var Kept = class extends Error {
	reason;
	detail;
	constructor(reason, detail) {
		super(reason);
		this.reason = reason;
		this.detail = detail;
	}
};
/** Generation files a Session folder may hold: `session.jsonl`, `session.v4.jsonl`, either compressed. */
const SESSION_FILE = /^session(\.v\d+)?\.jsonl(\.[a-z0-9]+)?$/;
/** How often a stopping Session is looked at, and how long it may take by default. */
const STOP_POLL_MS = 200;
const STOP_WAIT_MS = 1e4;
/** The stack's answer when it cannot unload a Session now: it archived it and queued the delete. */
function isQueued(error) {
	if (!(error instanceof Error)) return false;
	const flags = error;
	return flags.code === "AGENTIC_QUEUED" || flags.queued === true;
}
function activityDetail(activity) {
	return [...new Set(activity.map((entry) => entry.kind))].join(", ");
}
/**
* Bind the deletion operations to the Host; operations run one at a time.
* @param deps Host services.
* @returns Session and Workspace deletion.
*/
function sessionDeleter(deps) {
	let tail = Promise.resolve();
	const serial = (operation) => {
		const result = tail.then(operation);
		tail = result.catch(() => void 0);
		return result;
	};
	const header = async (id) => deps.liveHeader(id) ?? (await deps.persistence.stat(id))?.header;
	/** The Session and every subagent session below it, parents first. */
	const tree = (rootId, stored) => {
		const ids = [rootId];
		for (let index = 0; index < ids.length; index++) {
			const parent = ids[index];
			for (const snapshot of stored) if (snapshot.header.origin === "subagent" && snapshot.header.parentSession === parent && !ids.includes(snapshot.header.id)) ids.push(snapshot.header.id);
		}
		return ids;
	};
	/** Unload a live Session through the session controller, or explain why it stays. */
	const unload = async (id) => {
		if (!deps.isLive(id)) return;
		// Local patch: this DSH has no releaseAgent. Dispose the idle Agent directly so the Session unloads.
		const agents = deps.ctx.agents;
		if (typeof agents?.dispose === "function") {
			await agents.dispose(id);
			if (!deps.isLive(id)) return;
		}
		if (deps.release === void 0) throw new Kept("restart-required");
		let result;
		try {
			result = await deps.release(id);
		} catch (error) {
			if (isQueued(error)) throw new Kept("queued", error.message);
			throw error;
		}
		if (!result.released && result.reason === "active") throw new Kept("running", activityDetail(result.activity));
		if (deps.isLive(id)) throw new Kept("in-use");
	};
	/**
	* Stop whatever the Sessions run and wait until they are quiet. Returns what still runs, root Session first;
	* empty when all are quiet.
	*/
	const quiet = async (ids) => {
		const running = async () => {
			const found = [];
			for (const sessionId of ids) found.push(...await deps.activity(sessionId));
			return found;
		};
		let left = await running();
		if (left.length === 0 || deps.stop === void 0) return left;
		for (const sessionId of ids) if ((await deps.activity(sessionId)).length > 0) await deps.stop(sessionId);
		const pause = deps.pause ?? ((ms) => new Promise((done) => setTimeout(done, ms)));
		for (let waited = 0; waited < (deps.stopWaitMs ?? STOP_WAIT_MS); waited += STOP_POLL_MS) {
			left = await running();
			if (left.length === 0) return left;
			await pause(STOP_POLL_MS);
		}
		return running();
	};
	/** The verified folder of one Session, or undefined when nothing is on disk. */
	const folder = async (id, root) => {
		const snapshot = await deps.persistence.stat(id);
		if (snapshot === void 0) throw new Kept("not-found");
		if (snapshot.header.id !== id) throw new Kept("failed", `stored header names ${snapshot.header.id}`);
		const location = snapshot.location;
		if (location === void 0) return void 0;
		if (location.kind !== "jsonl" || !isAbsolute(location.path) || !SESSION_FILE.test(basename(location.path))) throw new Kept("unsupported-storage");
		const dir = dirname(location.path);
		const info = await lstat(dir);
		if (!info.isDirectory() || info.isSymbolicLink()) throw new Kept("failed", `${dir} is not a plain folder`);
		const segments = relative(root, await realpath(dir)).split(sep);
		if (segments.length !== 2 || segments.some((segment) => segment === "" || segment === "..")) throw new Kept("failed", `${dir} is not a session folder under ${root}`);
		for (const entry of await readdir(dir, { withFileTypes: true })) if (entry.isDirectory() || entry.isSymbolicLink()) throw new Kept("failed", `${dir} holds an unexpected entry ${entry.name}`);
		return dir;
	};
	const storeRoot = async () => {
		const root = deps.persistence.config?.root;
		if (typeof root !== "string" || root === "") throw new Kept("unsupported-storage");
		return realpath(resolve(root));
	};
	/** Delete one top-level Session with its subagent sessions. */
	const deleteOne = async (id) => {
		const found = await header(id);
		if (found === void 0) throw new Kept("not-found");
		if (found.origin === "subagent") throw new Kept("subagent");
		const root = await storeRoot();
		const ids = tree(id, await deps.persistence.list());
		const activity = await quiet(ids);
		if (activity.length > 0) throw new Kept("running", activityDetail(activity));
		await unload(id);
		for (const child of ids.slice(1)) await unload(child);
		const handles = [];
		try {
			for (const sessionId of ids) try {
				handles.push(await deps.persistence.open(sessionId, "write"));
			} catch (error) {
				if (error instanceof Error && error.name === "SessionAlreadyOwnedError") throw new Kept("in-use");
				throw error;
			}
			const folders = /* @__PURE__ */ new Map();
			for (const sessionId of ids) folders.set(sessionId, await folder(sessionId, root));
			const members = ids.map((sessionId) => ({
				sessionId,
				workspaces: deps.registry.list().filter((workspace) => workspace.sessionIds.includes(sessionId)),
				pinned: deps.registry.pinnedSessionIds.includes(sessionId)
			}));
			for (const dir of folders.values()) if (dir !== void 0) await rm(dir, { recursive: true });
			for (const member of members) {
				for (const workspace of member.workspaces) await workspace.detachSession(member.sessionId);
				if (member.pinned) await deps.registry.unpinSession(member.sessionId);
			}
		} finally {
			for (const handle of handles) try {
				await handle.close();
			} catch (error) {
				deps.warn("session-delete: closing a deleted session log failed", error);
			}
		}
		for (const sessionId of ids) deps.removed(sessionId);
		return ids;
	};
	/** Delete one Session, reporting a refusal instead of throwing it. */
	const attempt = async (id) => {
		try {
			return { deleted: await deleteOne(id) };
		} catch (error) {
			if (error instanceof Kept) return { kept: {
				sessionId: id,
				reason: error.reason,
				...error.detail === void 0 ? {} : { detail: error.detail }
			} };
			deps.warn(`session-delete: deleting session ${id} failed`, error);
			return { kept: {
				sessionId: id,
				reason: "failed",
				detail: error instanceof Error ? error.message : String(error)
			} };
		}
	};
	return {
		/**
		* Delete one Session and its subagent sessions.
		* @param id Session to delete.
		* @returns what was deleted, or why the Session was kept.
		*/
		deleteSession: (id) => serial(async () => {
			const outcome = await attempt(id);
			return "deleted" in outcome ? {
				deleted: outcome.deleted,
				kept: []
			} : {
				deleted: [],
				kept: [outcome.kept]
			};
		}),
		/**
		* Delete every Session of a Workspace, then the Workspace when none was kept. Subagent and already
		* missing members do not keep the Workspace.
		* @param workspaceId Workspace to delete.
		* @returns what was deleted, what was kept, and whether the Workspace was deleted.
		*/
		deleteWorkspace: (workspaceId) => serial(async () => {
			const workspace = deps.registry.get(workspaceId);
			if (workspace === void 0) return void 0;
			const deleted = [];
			const kept = [];
			for (const sessionId of [...workspace.sessionIds]) {
				if (deleted.includes(sessionId)) continue;
				const outcome = await attempt(sessionId);
				if ("deleted" in outcome) deleted.push(...outcome.deleted);
				else if (outcome.kept.reason !== "subagent" && outcome.kept.reason !== "not-found") kept.push(outcome.kept);
			}
			return {
				deleted,
				kept,
				workspaceDeleted: kept.length === 0 && await deps.registry.delete(workspaceId)
			};
		})
	};
}
// src/host/index.ts
/** Plugin name in the Loader. */
const name = "dsh-plugin-session-delete";
/** Services the deletion reads and changes. */
const inject = [
	"sessionPersistence",
	"workspaceRegistry",
	"sessions",
	"agents"
];
/** Route prefix under the connection's shared `/api` channel. */
const PREFIX = "sessionDelete.";
/** A request the browser sent with a payload this plugin refuses. */
var BadRequest = class extends Error {};
function payloadObject(payload) {
	if (typeof payload !== "object" || payload === null || Array.isArray(payload)) throw new BadRequest("payload must be an object");
	return payload;
}
function stringField(payload, key) {
	const value = payloadObject(payload)[key];
	if (typeof value !== "string" || value === "") throw new BadRequest(`${key} must be a non-empty string`);
	return value;
}
/**
* Mount the plugin.
* @param ctx Plugin context.
*/
function apply(ctx) {
	const release = () => {
		const controller = ctx.get("sessionController");
		return typeof controller?.releaseAgent === "function" ? controller.releaseAgent.bind(controller) : void 0;
	};
	const deleter = sessionDeleter({
		ctx,
		persistence: ctx.sessionPersistence,
		registry: ctx.workspaceRegistry,
		liveHeader: (id) => ctx.sessions.get(id)?.header,
		isLive: (id) => ctx.sessions.get(id) !== void 0 || ctx.agents.get(id) !== void 0,
		get release() {
			return release();
		},
		stop: async (id) => {
			try {
				await ctx.parallel("workspace/session-stop", { sessionId: id });
			} catch (error) {
				ctx.logger.warn(`session-delete: stopping session ${id} failed`, error);
			}
		},
		activity: (id) => ctx.waterfall("workspace/session-activity", { sessionId: id }, () => Promise.resolve([])),
		removed: (id) => {
			ctx.emit("api-session/removed", id);
		},
		warn: (message, error) => {
			ctx.logger.warn(message, error);
		}
	});
	const dispatch = async (endpoint, payload) => {
		switch (endpoint) {
			case "capabilities": return { releaseIdle: release() !== void 0 };
			case "deleteSession": return deleter.deleteSession(stringField(payload, "sessionId"));
			case "deleteWorkspace": {
				const report = await deleter.deleteWorkspace(stringField(payload, "workspaceId"));
				if (report === void 0) throw new BadRequest("the workspace no longer exists");
				return report;
			}
			default: throw new BadRequest(`unknown endpoint ${endpoint}`);
		}
	};
	const handle = async (endpoint, payload) => {
		try {
			return {
				ok: true,
				value: await dispatch(endpoint, payload)
			};
		} catch (error) {
			if (error instanceof BadRequest) return {
				ok: false,
				error: {
					code: "session-delete/bad-request",
					message: error.message
				}
			};
			ctx.logger.warn("session-delete: request failed", error);
			return {
				ok: false,
				error: {
					code: "session-delete/failed",
					message: error instanceof Error ? error.message : String(error)
				}
			};
		}
	};
	ctx.inject(["connection"], (scope) => {
		for (const endpoint of [
			"capabilities",
			"deleteSession",
			"deleteWorkspace"
		]) {
			const method = `${PREFIX}${endpoint}`;
			const route = {
				path: `/api/${method}`,
				methods: ["POST"],
				requestBody: "buffered",
				fetch: async (request) => {
					if (request.headers.get("content-type")?.split(";", 1)[0]?.trim().toLowerCase() !== "application/json") return new Response("content type must be application/json", { status: 415 });
					let body;
					try {
						body = await request.json();
					} catch (error) {
						return new Response("body is not JSON", { status: 400 });
					}
					let envelope;
					try {
						envelope = payloadObject(body);
					} catch (error) {
						return new Response("body is not a JSON object", { status: 400 });
					}
					const rpcId = typeof envelope.rpcId === "string" ? envelope.rpcId : "invalid-request";
					const result = envelope.type !== "client-request" || envelope.method !== method ? {
						ok: false,
						error: {
							code: "gateway/bad-request",
							message: `expected a client-request for ${method}`
						}
					} : await handle(endpoint, envelope.payload ?? {});
					return Response.json({
						type: "server-response",
						rpcId,
						result
					});
				}
			};
			scope.effect(() => scope.connection.fetch.register(route), `session-delete: /api/${method}`);
		}
	});
}
export { apply, inject, name };
