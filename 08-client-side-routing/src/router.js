
const BASE_PATH = import.meta.env.BASE_URL;


export function getPage(path) {
    const appPath = path.startsWith(BASE_PATH)
        ? path.slice(BASE_PATH.length - 1)
        : path;

    if (appPath === "/reserve" || appPath === "/reserve/") {
        return "reserve";
    }

    return "menu";
}
