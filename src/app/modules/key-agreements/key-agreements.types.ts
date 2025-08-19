import { BaseData } from "../base-data/base-data.types";


export interface KeyAgreement
{
    _id?: string;
    trainer?: BaseData;
    name?: string;
    type?: string;
    street?: string;
    postcode?: string;
    city?: string;
    mobile?: string;
    email?: string;
    keychain?: string;
    notes?: string;
    status2?:string;
    status?:string;
    history?: {
        keyAgreement?: {
            emailOpenDate?: Date;
            emailSentDate?: Date;
            isEmailOpen?: boolean;
            isEmailSent?: boolean;
        }
    },
    representedBy?: string;
    keyDetails?: [{
        number: number;
        keyNo?: string;
        remark?: string;
        issueDate?: Date;
        returnDate?: Date;
    }];
    keyAgreementID?:number;
    isSigned?: boolean;
    keyAgreementSigningDate?:Date;
    
}