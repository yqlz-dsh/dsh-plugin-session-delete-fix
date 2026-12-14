/** The row button, the confirmation dialog, and the watcher that leaves a deleted open conversation. */
import { type ReactNode } from 'react';
import type { Capabilities } from '../shared.ts';
import type { SessionRowProps, Translate } from './dsh.ts';
import type { SessionDeleteKey } from './locales.ts';
import type { SessionDeleteApi } from './rpc.ts';
import type { DeleteRequest, Store } from './store.ts';
/** Translate bound to this plugin's namespace. */
export type T = Translate<SessionDeleteKey>;
/** What the components share. */
export interface Shared {
    readonly api: SessionDeleteApi;
    readonly request: Store<DeleteRequest | null>;
    /** Sessions this page deleted, so an open conversation can leave them. */
    readonly deleted: Store<ReadonlySet<string>>;
    readonly capabilities: Store<Capabilities | null>;
    /** Open a new conversation in place of a deleted one. */
    readonly leave: () => void;
}
/**
 * Hover button on a Session row: opens the delete confirmation.
 * @param props Row identity, title and translate function.
 * @returns The icon button.
 */
export declare function RowButton({ sessionId, displayTitle, t, shared }: SessionRowProps & {
    t: T;
    shared: Shared;
}): ReactNode;
/**
 * The `shell.overlay` entry: the open confirmation, or nothing.
 * @param props Translate function and shared state.
 * @returns The dialog, or null.
 */
export declare function DeleteDialog({ t, shared }: {
    t: T;
    shared: Shared;
}): ReactNode;
/**
 * Conversation header entry that renders nothing: when the shown Session was deleted from this page, it opens a
 * new conversation instead.
 * @param props The conversation's Session and shared state.
 * @returns null.
 */
export declare function LeaveDeleted({ sessionId, shared }: SessionRowProps & {
    shared: Shared;
}): ReactNode;
