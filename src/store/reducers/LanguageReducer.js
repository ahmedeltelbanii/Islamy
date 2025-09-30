import initialLanguageState from "../states/LanguageState";

function languageReducer(state = initialLanguageState , action)
{
    switch(action.type)
    {
        case "CHANGE_LANG":
            state = {
                ...state,
                lang: action.payload
            }
            return state;
        default:
            return state;
    }
}

export default languageReducer;