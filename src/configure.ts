import { DI } from 'aurelia';
import { LockbotDefault } from './enums/lockbot';

export interface ILockbotConfig {
    /** Where a challenge is asked (LockbotChallengeHandler of blackcube/lockbot); a form can name its own */
    challengeUrl: string;
    /** Highest number tried to solve a challenge: the maxSecretNumber of the server */
    maxSecretNumber: number;
    /** Seconds the server accepts the solution of a challenge it issued */
    validity: number;
    /** Seconds before the end of the validity at which the solution is replaced by the one of a new challenge */
    validityOffset: number;
    /** Workers sharing the search; none given (default): one per logical processor */
    workers?: number;
}

export interface ILockbotConfiguration extends Configure {}
export const ILockbotConfiguration = DI.createInterface<ILockbotConfiguration>(
    'ILockbotConfiguration',
    x => x.singleton(Configure)
);

export class Configure {
    protected _config: ILockbotConfig = {
        challengeUrl: '/lockbot/challenge',
        maxSecretNumber: LockbotDefault.MaxSecretNumber,
        validity: LockbotDefault.Validity,
        validityOffset: LockbotDefault.ValidityOffset,
    };

    getConfig(): ILockbotConfig {
        return this._config;
    }

    get<K extends keyof ILockbotConfig>(key: K): ILockbotConfig[K] {
        return this._config[key];
    }

    set<K extends keyof ILockbotConfig>(key: K, val: ILockbotConfig[K]): ILockbotConfig[K] {
        this._config[key] = val;
        return val;
    }
}
