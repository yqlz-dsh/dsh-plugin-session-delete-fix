/** Ask the stack's plugin whether a session's code folder holds work that was not pushed. */
/** The address the stack offers; a harness without the stack's plugin answers 404. */
export declare const UNPUSHED_PATH = "/agentic-stack-assets/code/unpushed";
/**
 * @param sessionId Session the dialog is about.
 * @param ask The page's `fetch`, or a test's own.
 * @returns true only when the stack answered `warn: true`; any other answer or failure is false.
 */
export declare function hasUnpushedWork(sessionId: string, ask?: typeof fetch): Promise<boolean>;
