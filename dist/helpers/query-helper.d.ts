import { IPaginationOptions } from '../interfaces/pagination.interface';
export type PaginationMeta = {
    current: number;
    totalPages: number;
    prev?: number;
    next?: number;
};
export type QueryHelperResult = {
    filterConditions: Record<string, unknown>;
    sortConditions: Record<string, 1 | -1>;
    pagination: PaginationMeta;
    links: Record<string, string>;
    skip: number;
    limit: number;
};
export type QueryHelperOptions = {
    filterableOptions: Record<string, unknown>;
    paginationOptions: IPaginationOptions;
    searchableFields: string[];
    url: string;
    query: Record<string, unknown>;
    path: string;
    total: number;
};
export declare const queryHelper: (options: QueryHelperOptions) => QueryHelperResult;
//# sourceMappingURL=query-helper.d.ts.map