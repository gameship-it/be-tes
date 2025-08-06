"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.queryHelper = void 0;
const generate_query_string_1 = require("../utils/generate-query-string");
const pagination_helpers_1 = require("./pagination-helpers");
const queryHelper = (options) => {
    const { filterableOptions, paginationOptions, searchableFields, url, query, path, total, } = options;
    const { searchTerm, ...filtersData } = filterableOptions;
    const { page, limit, skip, sortBy, sortOrder } = (0, pagination_helpers_1.calculatePagination)(paginationOptions);
    const andConditions = [];
    const sortConditions = {};
    if (searchTerm) {
        andConditions.push({
            $or: searchableFields.map(field => ({
                [field]: {
                    $regex: searchTerm,
                    $options: 'i',
                },
            })),
        });
    }
    if (Object.keys(filtersData).length) {
        Object.entries(filtersData).forEach(([field, value]) => {
            andConditions.push({ [field]: value });
        });
    }
    if (sortBy && sortOrder) {
        sortConditions[sortBy] = sortOrder == 'asc' ? 1 : -1;
    }
    const filterConditions = andConditions.length > 0 ? { $and: andConditions } : {};
    const totalPages = Math.ceil(total / limit);
    const pagination = {
        current: page,
        totalPages,
    };
    if (page - 1 > 0)
        pagination.prev = page - 1;
    if (page < totalPages)
        pagination.next = page + 1;
    const links = {
        self: url,
    };
    if (pagination.prev) {
        links.prev = `${path}?${(0, generate_query_string_1.generateQueryString)({
            ...query,
            page: pagination.prev,
        })}`;
    }
    if (pagination.next) {
        links.next = `${path}?${(0, generate_query_string_1.generateQueryString)({
            ...query,
            page: pagination.next,
        })}`;
    }
    return {
        filterConditions,
        sortConditions,
        pagination,
        links,
        skip,
        limit,
    };
};
exports.queryHelper = queryHelper;
//# sourceMappingURL=query-helper.js.map