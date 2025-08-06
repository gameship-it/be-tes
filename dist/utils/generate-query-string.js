"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateQueryString = generateQueryString;
function generateQueryString(obj) {
    return Object.entries(obj)
        .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
        .join('&');
}
//# sourceMappingURL=generate-query-string.js.map