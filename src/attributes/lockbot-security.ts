import { bindable, customAttribute, ILogger, INode, IPlatform, resolve } from 'aurelia';
import type { IChallenge, ISolution } from '@blackcube/lockbot';
import { ILockbotConfiguration } from '../configure';
import { LockbotTarget } from '../enums/lockbot';
import { ILockbotService } from '../services/lockbot-service';

/**
 * Lockbot on a form, without any markup of its own: [data-lockbot=solution] is the field that receives the solution
 * posted with the form, [data-lockbot=submit] the buttons disabled as long as no solution is ready.
 *
 * A solution is used once: it is replaced by the one of a new challenge before the end of its validity, and after
 * each submit of the form. The value of the attribute, when there is one, is the URL the challenge is asked to.
 */
@customAttribute({ name: 'lockbot-security', defaultProperty: 'challengeUrl' })
export class LockbotSecurityCustomAttribute {
    @bindable() public challengeUrl: string = '';

    private submitButtons: HTMLButtonElement[] = [];
    private solutionField: HTMLInputElement | null = null;
    private renewalTimer: number | null = null;
    private renewalsCount: number = 0;

    public constructor(
        private readonly logger: ILogger = resolve(ILogger).scopeTo('lockbot-security'),
        private readonly element: HTMLFormElement = resolve(INode) as HTMLFormElement,
        private readonly options: ILockbotConfiguration = resolve(ILockbotConfiguration),
        private readonly lockbotService: ILockbotService = resolve(ILockbotService),
        private readonly p: IPlatform = resolve(IPlatform),
    ) {
    }

    /**
     * The search is started and not waited for: it takes seconds, the page must not wait for it to be attached.
     */
    public attached(): void {
        this.logger.debug('Attached');
        this.submitButtons = Array.from(this.element.querySelectorAll<HTMLButtonElement>(`[data-lockbot=${LockbotTarget.Submit}]`));
        this.solutionField = this.element.querySelector<HTMLInputElement>(`[data-lockbot=${LockbotTarget.Solution}]`);
        if (this.solutionField !== null) {
            this.element.addEventListener('submit', this.onSubmit);
            this.renewSolution();
        } else {
            this.logger.error(`No [data-lockbot=${LockbotTarget.Solution}] field in the form: it is not protected`);
        }
    }

    public detaching(): void {
        this.logger.debug('Detaching');
        this.element.removeEventListener('submit', this.onSubmit);
        this.renewalsCount++;
        this.clearRenewalTimer();
        this.lockbotService.stop();
    }

    /**
     * The solution leaves with the form and the server accepts it once: the next one is prepared as soon as the form
     * data has been read, which the browser does right after the submit event.
     */
    private onSubmit = (): void => {
        this.clearRenewalTimer();
        this.renewalTimer = this.p.setTimeout(this.renewSolution, 0);
    };

    /**
     * Asks a new challenge and solves it; the next renewal is planned first, so a failure is tried again then.
     */
    private renewSolution = (): void => {
        this.renewalsCount++;
        const renewal = this.renewalsCount;
        const keptSeconds = Math.max(1, this.options.get('validity') - this.options.get('validityOffset'));
        this.clearRenewalTimer();
        this.renewalTimer = this.p.setTimeout(this.renewSolution, keptSeconds * 1000);
        this.lockbotService.stop();
        this.forgetSolution();
        this.lockbotService.getChallenge(this.getChallengeUrl())
            .then((challenge: IChallenge) => {
                let search: Promise<ISolution | null> = Promise.resolve(null);
                if (renewal === this.renewalsCount) {
                    search = this.lockbotService.solveChallenge(challenge, this.options.get('maxSecretNumber'));
                }
                return search;
            })
            .then((solution: ISolution | null) => {
                if (renewal === this.renewalsCount) {
                    if (solution === null) {
                        throw new Error('no number up to maxSecretNumber solves the challenge');
                    }
                    this.keepSolution(solution);
                }
            })
            .catch((error: unknown) => {
                const message = error instanceof Error ? error.message : String(error);
                this.logger.error(`No solution, tried again in ${keptSeconds} s: ${message}`);
            });
    };

    private getChallengeUrl(): string {
        let challengeUrl = this.options.get('challengeUrl');
        if (this.challengeUrl !== '') {
            challengeUrl = this.challengeUrl;
        }
        return challengeUrl;
    }

    private keepSolution(solution: ISolution): void {
        if (this.solutionField !== null) {
            this.solutionField.value = this.lockbotService.stringifySolution(solution);
        }
        this.submitButtons.forEach((submitButton: HTMLButtonElement) => {
            submitButton.disabled = false;
        });
        this.logger.debug('Solution ready');
    }

    private forgetSolution(): void {
        if (this.solutionField !== null) {
            this.solutionField.value = '';
        }
        this.submitButtons.forEach((submitButton: HTMLButtonElement) => {
            submitButton.disabled = true;
        });
    }

    private clearRenewalTimer(): void {
        if (this.renewalTimer !== null) {
            this.p.clearTimeout(this.renewalTimer);
            this.renewalTimer = null;
        }
    }
}
