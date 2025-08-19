import { KaderBildung } from "src/app/modules/kaderbildung/kaderbildung.types";


export interface FeedBackTable{
    teamName?:string;
    players?:KaderBildung[];
    b?:number;
    u?:number;
    v?:number;
}