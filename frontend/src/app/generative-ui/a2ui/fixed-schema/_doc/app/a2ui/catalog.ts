"use client";

/**
 * ADDED (whole file): the Fixed Schema page's "Declare the component definitions", "Implement the
 * React renderers" and "Wire the catalog" steps show NO code on the ADK JS page (banner: "Not
 * available for ADK JS yet"), so `./a2ui/catalog` does not exist for a reader. This stand-in is the
 * basic catalog only (no Title / Airport / Arrow / AirlineBadge / PriceTag), from the "Wire the
 * catalog" prose: `createCatalog(..., { includeBasicCatalog: true })`.
 */
import { createCatalog } from "@copilotkit/a2ui-renderer";

export const catalog = createCatalog({}, {}, { includeBasicCatalog: true });
