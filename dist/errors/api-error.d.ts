declare class ApiError extends Error {
    statusCode: number;
    constructor(statusCode: number, message: string | undefined, stack?: string);
}
export default ApiError;
//# sourceMappingURL=api-error.d.ts.map