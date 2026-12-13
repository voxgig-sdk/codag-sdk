import { CodagEntityBase } from '../CodagEntityBase';
import type { CodagSDK } from '../CodagSDK';
import type { Control } from '../types';
import type { WorkspacePolicy, WorkspacePolicyMatch, WorkspacePolicyLoadMatch, WorkspacePolicyUpdateData } from '../CodagTypes';
declare class WorkspacePolicyEntity extends CodagEntityBase<WorkspacePolicy, WorkspacePolicyMatch> {
    constructor(client: CodagSDK, entopts: any);
    make(this: WorkspacePolicyEntity): WorkspacePolicyEntity;
    load(this: any, reqmatch?: WorkspacePolicyLoadMatch, ctrl?: Control): Promise<WorkspacePolicyEntity>;
    update(this: any, reqdata?: WorkspacePolicyUpdateData, ctrl?: Control): Promise<WorkspacePolicyEntity>;
}
export { WorkspacePolicyEntity };
