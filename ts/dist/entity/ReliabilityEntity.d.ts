import { CodagEntityBase } from '../CodagEntityBase';
import type { CodagSDK } from '../CodagSDK';
import type { Control } from '../types';
import type { Reliability, ReliabilityMatch, ReliabilityLoadMatch } from '../CodagTypes';
declare class ReliabilityEntity extends CodagEntityBase<Reliability, ReliabilityMatch> {
    constructor(client: CodagSDK, entopts: any);
    make(this: ReliabilityEntity): ReliabilityEntity;
    load(this: any, reqmatch?: ReliabilityLoadMatch, ctrl?: Control): Promise<ReliabilityEntity>;
}
export { ReliabilityEntity };
