import { CodagEntityBase } from '../CodagEntityBase';
import type { CodagSDK } from '../CodagSDK';
import type { Control } from '../types';
import type { Breakdown, BreakdownMatch, BreakdownLoadMatch } from '../CodagTypes';
declare class BreakdownEntity extends CodagEntityBase<Breakdown, BreakdownMatch> {
    constructor(client: CodagSDK, entopts: any);
    make(this: BreakdownEntity): BreakdownEntity;
    load(this: any, reqmatch?: BreakdownLoadMatch, ctrl?: Control): Promise<BreakdownEntity>;
}
export { BreakdownEntity };
