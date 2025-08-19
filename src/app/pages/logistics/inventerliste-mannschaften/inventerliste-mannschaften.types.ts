export interface InventerListe {
    _id?: string;
    team?: string;
    tenueherstellerm?: string;
    tenusponsor?: string;
    shirtSoll?: string;
    shirtIst?: string;
    hosenSoll?: string;
    hosenIst?: string;
    sockenSoll?: string;
    sockenIst?: string;
    trainingBallSoll?: string;
    trainingBallIst?: string;
    drinkingBottleSoll?: string;
    drinkingBottleIst?: string;
    colorOverCoatSoll?: string;
    colorOverCoatIst?: string;
    matchBallSoll?: string;
    matchBallIst?: string;
    miscellaneous?: string;
    hosenSize?: string;
    socken?: string;
    sockenSize?: string;
    stulpen?: string;
    stulpenSize?: string;
    trainingBall?: string;
    drinkingBottle?: string;
    miscellaneous2?: string;
    matchBall?: string;
    remark?: string;
    vorname?: string;
    submitDate?: Date;
    shirts?: [{
        shirtNo?: string;
        shirtNoSize?: string;
    }]
    hosen?: [{
        hosenNo?: string;
        hosenSize?: string;
    }]
    overCoat?: [{
        overCoatColour?: string;
        overCoatSize?: string;
        overCoatNumber?: string;
    }]

}