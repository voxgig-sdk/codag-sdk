import { CodagEntityBase } from '../CodagEntityBase';
import type { CodagSDK } from '../CodagSDK';
import type { Control } from '../types';
import type { ActionEnvelope, ActionEnvelopeMatch, ActionEnvelopeCreateData } from '../CodagTypes';
declare class ActionEnvelopeEntity extends CodagEntityBase<ActionEnvelope, ActionEnvelopeMatch> {
    constructor(client: CodagSDK, entopts: any);
    make(this: ActionEnvelopeEntity): ActionEnvelopeEntity;
    create(this: any, reqdata?: ActionEnvelopeCreateData, ctrl?: Control): Promise<ActionEnvelopeEntity>;
}
export { ActionEnvelopeEntity };
