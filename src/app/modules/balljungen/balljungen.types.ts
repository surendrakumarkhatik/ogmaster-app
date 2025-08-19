

import { Member } from "../mitglieder/mitglieder.types";
import { Team } from "../teams/teams.types";

export interface Balljungen {
    _id?:string;
    fname?:string;
    lname?:string;
    gegner?:string;
    gender?:string;
    date?:Date;
    ballboys?:[Member];
    ballboys2?: [{
        firstname?: string;
        lastname?: string;
    }];
    
}