import type { ApiResponse } from "./types";

/** Respuesta JSON tipada para los Route Handlers. */
export function jsonResponse<T>(body: ApiResponse<T>, init?: ResponseInit) {
  return Response.json(body, init);
}
