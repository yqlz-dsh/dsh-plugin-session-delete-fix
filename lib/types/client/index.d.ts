import type { ClientContext } from './dsh.ts';
/** Services the contribution uses; `connection` carries the Host routes. */
export declare const inject: string[];
/**
 * Register the dictionaries, styles, menu items and slot entries.
 * @param ctx - client plugin context.
 */
export declare function apply(ctx: ClientContext): void;
