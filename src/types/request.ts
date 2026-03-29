import { IncomingMessage } from 'http';

/**
 * Minimal request shape used by the router and controllers.
 */
import type { ServerResponse } from 'http';

export interface Request extends IncomingMessage {
  params?: Record<string, string>;
  query?: Record<string, string>;
  body?: any;
}

export type Response = ServerResponse;
