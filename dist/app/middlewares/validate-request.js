"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const validateRequest = (zodSchema) => async (req, res, next) => {
    try {
        await zodSchema.parseAsync({
            body: req.body,
            query: req.query,
            params: req.params,
            cookies: req.cookies,
            file: req.file,
            files: req.files,
        });
        return next();
    }
    catch (error) {
        next(error);
    }
};
exports.default = validateRequest;
//# sourceMappingURL=validate-request.js.map