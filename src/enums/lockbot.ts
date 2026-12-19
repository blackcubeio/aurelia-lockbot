/** What the attribute looks for inside the form: the values of data-lockbot */
export enum LockbotTarget {
    Submit = 'submit',
    Solution = 'solution',
}

export enum LockbotDefault {
    MaxSecretNumber = 1000000,
    Validity = 120,
    ValidityOffset = 10,
}
