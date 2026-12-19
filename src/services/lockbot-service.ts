import { DI, IContainer } from 'aurelia';
import { LockbotService } from '@blackcube/lockbot';
import { ILockbotConfiguration } from '../configure';

export interface ILockbotService extends LockbotService {}

/**
 * The service of @blackcube/lockbot, built with the workers of the configuration. A new one at each resolution: a
 * LockbotService runs one search at a time, so each protected form has its own.
 */
export const ILockbotService = DI.createInterface<ILockbotService>(
    'ILockbotService',
    x => x.callback((container: IContainer) => {
        return new LockbotService({
            workers: container.get(ILockbotConfiguration).get('workers'),
        });
    })
);
