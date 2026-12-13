import { CodagEntityBase } from '../CodagEntityBase';
import type { CodagSDK } from '../CodagSDK';
import type { Control } from '../types';
import type { ModelPrice, ModelPriceMatch, ModelPriceListMatch } from '../CodagTypes';
declare class ModelPriceEntity extends CodagEntityBase<ModelPrice, ModelPriceMatch> {
    constructor(client: CodagSDK, entopts: any);
    make(this: ModelPriceEntity): ModelPriceEntity;
    list(this: any, reqmatch?: ModelPriceListMatch, ctrl?: Control): Promise<ModelPriceEntity[]>;
}
export { ModelPriceEntity };
