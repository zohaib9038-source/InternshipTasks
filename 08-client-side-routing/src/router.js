export function getPage(path) {
    if (path === "/reserve" || path === "/reserve/") {
        return "reserve";
    }

    return "menu";
}
