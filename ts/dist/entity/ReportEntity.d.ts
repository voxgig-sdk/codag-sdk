import { CodagEntityBase } from '../CodagEntityBase';
import type { CodagSDK } from '../CodagSDK';
import type { Control } from '../types';
import type { Report, ReportMatch, ReportLoadMatch } from '../CodagTypes';
declare class ReportEntity extends CodagEntityBase<Report, ReportMatch> {
    constructor(client: CodagSDK, entopts: any);
    make(this: ReportEntity): ReportEntity;
    load(this: any, reqmatch?: ReportLoadMatch, ctrl?: Control): Promise<ReportEntity>;
}
export { ReportEntity };
