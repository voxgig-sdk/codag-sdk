import { CodagEntityBase } from '../CodagEntityBase';
import type { CodagSDK } from '../CodagSDK';
import type { Control } from '../types';
import type { MetricsBatch, MetricsBatchMatch, MetricsBatchCreateData } from '../CodagTypes';
declare class MetricsBatchEntity extends CodagEntityBase<MetricsBatch, MetricsBatchMatch> {
    constructor(client: CodagSDK, entopts: any);
    make(this: MetricsBatchEntity): MetricsBatchEntity;
    create(this: any, reqdata?: MetricsBatchCreateData, ctrl?: Control): Promise<MetricsBatchEntity>;
}
export { MetricsBatchEntity };
