import type { ml } from './ml';

export type MessageKey = keyof typeof ml;
/** Shape every locale dictionary must satisfy: the same keys as Malayalam. */
export type Messages = Record<MessageKey, string>;
