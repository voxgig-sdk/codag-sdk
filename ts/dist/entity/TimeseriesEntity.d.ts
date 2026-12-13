import { CodagEntityBase } from '../CodagEntityBase';
import type { CodagSDK } from '../CodagSDK';
import type { Control } from '../types';
import type { Timeseries, TimeseriesMatch, TimeseriesLoadMatch } from '../CodagTypes';
declare class TimeseriesEntity extends CodagEntityBase<Timeseries, TimeseriesMatch> {
    constructor(client: CodagSDK, entopts: any);
    make(this: TimeseriesEntity): TimeseriesEntity;
    load(this: any, reqmatch?: TimeseriesLoadMatch, ctrl?: Control): Promise<TimeseriesEntity>;
}
export { TimeseriesEntity };
