import { CodagEntityBase } from '../CodagEntityBase';
import type { CodagSDK } from '../CodagSDK';
import type { Control } from '../types';
import type { Status, StatusMatch, StatusLoadMatch } from '../CodagTypes';
declare class StatusEntity extends CodagEntityBase<Status, StatusMatch> {
    constructor(client: CodagSDK, entopts: any);
    make(this: StatusEntity): StatusEntity;
    load(this: any, reqmatch?: StatusLoadMatch, ctrl?: Control): Promise<StatusEntity>;
}
export { StatusEntity };
