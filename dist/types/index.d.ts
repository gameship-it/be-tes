import { IPaginationOptions } from '../interfaces/pagination.interface';
export type Result = {
    filterConditions: Record<string, unknown>;
    sortConditions: Record<string, string>;
} & Partial<IPaginationOptions>;
export type Options = {
    paginationOptions: IPaginationOptions;
    url: string;
    query: Record<string, unknown>;
    path: string;
    total: number;
};
export type QueryOptions = {
    filterConditions: Record<string, unknown>;
    sortConditions: Record<string, 1 | -1>;
    skip: number;
    limit: number;
    pagination?: IPaginationOptions;
    total?: number;
};
//# sourceMappingURL=index.d.ts.map