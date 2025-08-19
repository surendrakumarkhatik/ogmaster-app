import { Member } from "../mitglieder/mitglieder.types";
import { Team } from "../teams/teams.types";

export interface KaderBildung {
    _id?:string;
    testEmail?:string;
    fname?:string;
    email?:string;
    birthday?:string;
    name?:string;
    gender?:string;
    mobile?:string;
    team?:string;
    isPlayerLoggedOut?:Boolean;
    isEdit?:Boolean;
    isEditedInList?:Boolean;
    isSelected?:Boolean;
    user?:Member;
    teamNeu?:string;
    remark?:string;
    history?:{
        Kaderbildung: {
            isEmailOpen: Boolean;
            isLinkOpen:Boolean;
            emailSentDate: Date,
            kaderLinkOpenDate: Date,
            isEmailSent: Boolean,
        },
    };
    returnMessage?:string;

}