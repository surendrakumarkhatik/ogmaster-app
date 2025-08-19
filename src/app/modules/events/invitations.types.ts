export interface Trainingslager
{
    _id?: string;
    instructions?:Array<any>;
    eventCategory?:string;
    event?:string;
    teams?:any[];
    title?:string;
    emailTextForCity?:string;
    emailTextForTeams?:string;
    registrationDeadline?:string;
    departureFlightNumber?:string;
    arrivalFlightNumber?:string;
    eventPrice?:string;
    partialPayment?:string;
    zahlungsfrist?:string;
    zahlungsfrist1tz?:string;
    zahlungsfrist2tz?:string;
    user?:any;


}

export interface Invitation
{
    _id?: string;
    paid?:Boolean;
    mailConfirmation?:Boolean;
    mailPartialPayment?:Boolean;
    inviteplayer?:any;
    testEmail?:string;
    lastname?:string;
    clothSize?:string;
    chargeType?:string;
    fname?:string;
    email?:string;
    emailParent1?:string;
    emailParent2?:string;
    birthday?:string;
    gender?:string;
    mobile?:string;
    mobile2?:string;
    mobileFather?:string;
    mobileMother?:string;
    team?:any;
    notes?:string;
    cancellationInsurance?:string;
    isPlayerLoggedOut?:Boolean;
    parentTerms?:Boolean;
    parentFname?:string;
    parentGender?:string;
    parentLastname?:string;
    parentRegistrationDeadline?:string;
    parentIsEatPork?:string;
    parentMobile?:string;
    parentMobile2?:string;
    parentEmail?:string;
    parentBirthday?:string;
    parentNotes?:string;
    parentChargeType?:string;
    parentCancellationInsurance?:string;
    parentSelectedInvitation?:string;
    statusTLCamisole?:string;
    user?:any;
   


}