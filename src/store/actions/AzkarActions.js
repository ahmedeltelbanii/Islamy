// Change Morning Azkar Action

export function changeMorningAzkar(payload)
{
    return(
        {
            type : "CHANGE_MORNING_AZKAR",
            payload : payload
        }
    )
}

// Change Evening Azkar Action

export function changeEveningAzkar(payload)
{
    return(
        {
            type : "CHANGE_EVENING_AZKAR",
            payload : payload
        }
    )
}

// Change Wakingup Azkar Action

export function changeWakingupAzkar(payload)
{
    return(
        {
            type : "CHANGE_WAKINGUP_AZKAR",
            payload : payload
        }
    )
}

// Change Sleeping Azkar Action

export function changeSleepingAzkar(payload)
{
    return(
        {
            type : "CHANGE_SLEEPING_AZKAR",
            payload : payload
        }
    )
}