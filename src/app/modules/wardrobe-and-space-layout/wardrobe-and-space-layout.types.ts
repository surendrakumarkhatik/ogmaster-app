

export interface WardobeAndSpace {
    Montag?: [
        {
            _id?: string;
            teamName?: string;
            wardrobe?: string;
            space?: string;
            day?: string;
            from?: string;
            to?: string;
            fromMinutes?: string;
            fromHours?: string;
            toMinutes?: string;
            toHours?: string;
            isChecked?: Boolean;
            isGameCancel?: Boolean;
            remark?: string;
            gameCancelReason?: string;
            gameCancelNotice?: string;

        }
    ],
    Dienstag?: [
        {
            _id?: string;
            teamName?: string;
            wardrobe?: string;
            space?: string;
            day?: string;
            from?: string;
            to?: string;
            fromMinutes?: string;
            fromHours?: string;
            toMinutes?: string;
            toHours?: string;
            isChecked?: Boolean;
            isGameCancel?: Boolean;
            remark?: string;
            gameCancelReason?: string;
            gameCancelNotice?: string;

        }
    ],
    Mittwoch?: [
        {
            _id?: string;
            teamName?: string;
            wardrobe?: string;
            space?: string;
            day?: string;
            from?: string;
            to?: string;
            fromMinutes?: string;
            fromHours?: string;
            toMinutes?: string;
            toHours?: string;
            isChecked?: Boolean;
            isGameCancel?: Boolean;
            remark?: string;
            gameCancelReason?: string;
            gameCancelNotice?: string;

        }
    ],
    Donnerstag?: [
        {
            _id?: string;
            teamName?: string;
            wardrobe?: string;
            space?: string;
            day?: string;
            from?: string;
            to?: string;
            fromMinutes?: string;
            fromHours?: string;
            toMinutes?: string;
            toHours?: string;
            isChecked?: Boolean;
            isGameCancel?: Boolean;
            remark?: string;
            gameCancelReason?: string;
            gameCancelNotice?: string;

        }
    ],
    Freitag?: [
        {
            _id?: string;
            teamName?: string;
            wardrobe?: string;
            space?: string;
            day?: string;
            from?: string;
            to?: string;
            fromMinutes?: string;
            fromHours?: string;
            toMinutes?: string;
            toHours?: string;
            isChecked?: Boolean;
            isGameCancel?: Boolean;
            remark?: string;
            gameCancelReason?: string;
            gameCancelNotice?: string;

        }
    ],
    Samstag?: [
        {
            _id?: string;
            teamName?: string;
            wardrobe?: string;
            space?: string;
            day?: string;
            from?: string;
            to?: string;
            fromMinutes?: string;
            fromHours?: string;
            toMinutes?: string;
            toHours?: string;
            isChecked?: Boolean;
            isGameCancel?: Boolean;
            remark?: string;
            gameCancelReason?: string;
            gameCancelNotice?: string;

        }
    ],
    Sonntag?: [
        {
            _id?: string;
            teamName?: string;
            wardrobe?: string;
            space?: string;
            day?: string;
            from?: string;
            to?: string;
            fromMinutes?: string;
            fromHours?: string;
            toMinutes?: string;
            toHours?: string;
            isChecked?: Boolean;
            isGameCancel?: Boolean;
            remark?: string;
            gameCancelReason?: string;
            gameCancelNotice?: string;

        }
    ],


}



export interface WardobeAndSpaceList {
    _id: string;
    TrainingsPlanID: string;
    week: String;
    year: String;
    trainings?: [
        {
            _id?: string;
            teamName?: string;
            wardrobe?: string;
            space?: string;
            day?: string;
            from?: string;
            to?: string;
            fromMinutes?: string;
            fromHours?: string;
            toMinutes?: string;
            toHours?: string;
            isChecked?: Boolean;
            isGameCancel?: Boolean;
            remark?: string;
            gameCancelReason?: string;
            gameCancelNotice?: string;

        }
    ],
    customTrainings?: [
        {
            _id?: string;
            teamName?: string;
            wardrobe?: string;
            space?: string;
            day?: string;
            from?: string;
            to?: string;
            fromMinutes?: string;
            fromHours?: string;
            toMinutes?: string;
            toHours?: string;
            isChecked?: Boolean;
            isGameCancel?: Boolean;
            remark?: string;
            gameCancelReason?: string;
            gameCancelNotice?: string;

        }
    ],
}


export interface TrainingDataWardobeAndSpace {
    _id?: string;
    teamName?: string;
    wardrobe?: string;
    space?: string;
    day?: string;
    from?: string;
    to?: string;
    fromMinutes?: string;
    fromHours?: string;
    toMinutes?: string;
    toHours?: string;
    isChecked?: Boolean;
    isMailAdd?: Boolean;
    isGameCancel?: Boolean;
    remark?: string;
    gameCancelReason?: string;
    gameCancelNotice?: string;

}

export interface CancellationDataWardobeAndSpace {
    data?: [{
        teamName?: string;
        trainings?: TrainingDataWardobeAndSpace[]
    }]
}
