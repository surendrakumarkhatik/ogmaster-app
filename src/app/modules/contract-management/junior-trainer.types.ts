export interface Juniorentrainer {
    _id?: string;
    contractID?: {
        type: Number,
        unique: true,
    },
    user?: {
        _id?: any
        fname?: String,
        name?: String,
        street?: String,
        postcode?: String,
        city?: String,
        mobile?: String,
        email?: String,
        ahvNr?: String,
        iban?: String
    },
    team?: String,
    season?: String,
    basicExpenses?: Number,
    materialContribution?: Number,
    expenseShare?: string,
    materialContributionGoalPlayer?: Number,
    startDate?: Date,
    endDate?: Date,
    matchExpenses?: String,
    contractType?: String,
    token?: String,
    type?: String,
    isSigned?: Boolean,
    contractSignatureImageURL?: String,
    contractSignatureImageDest?: String,
    contractSigningDate?: Date,
    role?: String,
    chargeType?: String,
    flatRateCharges?: string,
    wageShare?: string,
    payout?: String,
    status?: String;
    history?: {
        reminder?: {
            isEmailSent?: Boolean,
            isContractLinkOpen?: Boolean,
            emailSentDate?: Date,
            contractLinkOpenDate?: Date
        }
    }
}