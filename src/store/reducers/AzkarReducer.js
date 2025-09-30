import initialAzkarState from "../states/AzkarState";

function azkarReducer(state = initialAzkarState , action)
{
    switch(action.type)
    {
        case "CHANGE_MORNING_AZKAR":
            state = {
                ...state,
                morningAzkar : action.payload
            }
            return state;
        case "CHANGE_EVENING_AZKAR":
            state = {
                ...state,
                eveningAzkar : action.payload
            }
            return state;
        case "CHANGE_WAKINGUP_AZKAR":
            state = {
                ...state,
                wakingupAzkar : action.payload
            }
            return state;
        case "CHANGE_SLEEPING_AZKAR":
            state = {
                ...state,
                sleepingAzkar : action.payload
            }
            return state;
        default: 
            return state;
    }
}

export default azkarReducer;