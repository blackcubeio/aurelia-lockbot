import { IContainer, IRegistry } from 'aurelia';
import { type ILockbotConfig, ILockbotConfiguration } from './configure';
import { LockbotTarget } from './enums/lockbot';
import { ILockbotService } from './services/lockbot-service';
import { LockbotSecurityCustomAttribute } from './attributes/lockbot-security';

export {
    LockbotTarget,
    ILockbotConfiguration,
    ILockbotService,
    LockbotSecurityCustomAttribute
};

/** The interfaces: named apart, as a bundler transpiling file by file cannot tell them from the values. */
export type {
    ILockbotConfig
};

function createLockbotConfiguration(optionsCallback?: (options: ILockbotConfig) => void) {
    return {
        register(container: IContainer) {
            const configClass = container.get(ILockbotConfiguration);

            if (optionsCallback !== undefined) {
                const options = configClass.getConfig();
                optionsCallback(options);
            }

            return container.register(LockbotSecurityCustomAttribute as unknown as IRegistry);
        },
        customize(callback: (options: ILockbotConfig) => void) {
            return createLockbotConfiguration(callback);
        }
    };
}

export const LockbotConfiguration = createLockbotConfiguration();
