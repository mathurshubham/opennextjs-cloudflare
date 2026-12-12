// Replaces the `cacheHandlerPaths` block of `@opennextjs/aws/core/util.js`.
//
// `require.resolve` can not resolve the cache handlers on Workers, the paths are set to empty strings.
//
// Note: keep the markers at the start of the line, they are matched by `openNextReplacementPlugin`.

//#override cacheHandlerPaths
export const cacheHandlerPath = "";
export const composableCacheHandlerPath = "";
//#endOverride
