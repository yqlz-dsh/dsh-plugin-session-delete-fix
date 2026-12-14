import type { DeleteReport } from '../shared.ts';
import type { ReleaseResult, SessionActivity, SessionHeader, SessionPersistence, WorkspaceRegistry } from './dsh.ts';
/** What deletion needs from the Host. */
export interface DeleteDeps {
    readonly persistence: SessionPersistence;
    readonly registry: WorkspaceRegistry;
    /** Session header of a live Session, or undefined when none is live. */
    readonly liveHeader: (id: string) => SessionHeader | undefined;
    /** Whether a Session or its Agent is live in this process. */
    readonly isLive: (id: string) => boolean;
    /** The session controller's `releaseAgent`, when this DSH provides it. */
    readonly release: ((id: string) => Promise<ReleaseResult>) | undefined;
    /** Work the `workspace/session-activity` providers report for a Session. */
    readonly activity: (id: string) => Promise<readonly SessionActivity[]>;
    /** Ask the owners of a Session's running work to stop it. Without it a running Session is kept. */
    readonly stop?: (id: string) => Promise<void>;
    /** Wait between two looks at a stopping Session; real time unless a test gives its own. */
    readonly pause?: (ms: number) => Promise<void>;
    /** How long a stopping Session may take to go quiet. */
    readonly stopWaitMs?: number;
    /** Tell Clients a Session is gone. */
    readonly removed: (id: string) => void;
    readonly warn: (message: string, error?: unknown) => void;
}
/**
 * Bind the deletion operations to the Host; operations run one at a time.
 * @param deps Host services.
 * @returns Session and Workspace deletion.
 */
export declare function sessionDeleter(deps: DeleteDeps): {
    /**
     * Delete one Session and its subagent sessions.
     * @param id Session to delete.
     * @returns what was deleted, or why the Session was kept.
     */
    deleteSession: (id: string) => Promise<DeleteReport>;
    /**
     * Delete every Session of a Workspace, then the Workspace when none was kept. Subagent and already
     * missing members do not keep the Workspace.
     * @param workspaceId Workspace to delete.
     * @returns what was deleted, what was kept, and whether the Workspace was deleted.
     */
    deleteWorkspace: (workspaceId: string) => Promise<DeleteReport | undefined>;
};
