
export interface GameSchedules {
    _id?: string;
    gameSchedueId?: string;
    week?: String;
    year?: String;
    schedule?: [{
        _id?: string;
        day?: string;
        date?: Date;
        kickOff?: string;
        kickHours?: string;
        kickMinutes?: string;
        homeTeam?: string;
        visitingTeam?: string;
        wardobeHome?: string;
        wardobeGuest?: string;
        space?: string;
        supplyGate?: boolean;
        isGameCancel?: boolean;
        remark?: string;
        typeOfGame?: string;

    }]
}