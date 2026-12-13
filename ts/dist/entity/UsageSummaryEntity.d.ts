import { CodagEntityBase } from '../CodagEntityBase';
import type { CodagSDK } from '../CodagSDK';
import type { Control } from '../types';
import type { UsageSummary, UsageSummaryMatch, UsageSummaryLoadMatch } from '../CodagTypes';
declare class UsageSummaryEntity extends CodagEntityBase<UsageSummary, UsageSummaryMatch> {
    constructor(client: CodagSDK, entopts: any);
    make(this: UsageSummaryEntity): UsageSummaryEntity;
    load(this: any, reqmatch?: UsageSummaryLoadMatch, ctrl?: Control): Promise<UsageSummaryEntity>;
}
export { UsageSummaryEntity };
