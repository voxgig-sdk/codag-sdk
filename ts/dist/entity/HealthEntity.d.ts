import { CodagEntityBase } from '../CodagEntityBase';
import type { CodagSDK } from '../CodagSDK';
import type { Control } from '../types';
import type { Health, HealthMatch, HealthLoadMatch } from '../CodagTypes';
declare class HealthEntity extends CodagEntityBase<Health, HealthMatch> {
    constructor(client: CodagSDK, entopts: any);
    make(this: HealthEntity): HealthEntity;
    load(this: any, reqmatch?: HealthLoadMatch, ctrl?: Control): Promise<HealthEntity>;
}
export { HealthEntity };
