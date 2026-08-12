// preview only.
//
// next rewrites its own asset urls when basePath is set, but not the plain
// anchors this app uses for navigation, nor the runtime fetch of the
// aggregated json. Both have to be prefixed by hand.
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const withBase = (path: string) => `${BASE_PATH}${path}`;
