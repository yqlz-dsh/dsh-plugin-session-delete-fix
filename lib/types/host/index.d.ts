import type { HostContext } from './dsh.ts';
export type * from '../shared.ts';
/** Plugin name in the Loader. */
export declare const name = "dsh-plugin-session-delete";
/** Services the deletion reads and changes. */
export declare const inject: string[];
/**
 * Mount the plugin.
 * @param ctx Plugin context.
 */
export declare function apply(ctx: HostContext): void;
