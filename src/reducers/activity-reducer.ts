import { Activity } from "../types"

export type ActivityActions =
    { type: 'save-activity', payload: { newActivity: Activity } } |
    { type: 'set-activeId', payload: { id: Activity['id'] } } |
    { type: 'delete-activity', payload: { id: Activity['id'] } } |
    { type: 'restart-app'}

export type ActivityState = {
    activities: Activity[],
    activeId: Activity['id'],
    
}

const localStorageActiviti = (): Activity[] =>{
const activities = localStorage.getItem('activities')
return activities? JSON.parse(activities) : []
}

export const initialState: ActivityState = {
    activities: localStorageActiviti(),
    activeId: ''
}

export const activityReducer = (
    state: ActivityState = initialState,
    action: ActivityActions

) => {
    if (action.type === 'save-activity') {

        let updatedActivities: Activity[] = []

        if (state.activeId) {

            updatedActivities = state.activities.map(activ => activ.id === state.activeId ? action.payload.newActivity : activ)

        }
        else {
            updatedActivities = [...state.activities, action.payload.newActivity]
        }

        return {
            ...state,
            activities: updatedActivities,
            activeId: ''
        }
    }
    
    if (action.type === 'set-activeId') {
        return {
            ...state,
            activeId: action.payload.id
        }
    }

    if (action.type === 'delete-activity') {

        return {
            ...state,
            activities: state.activities.filter(activ => activ.id !== action.payload.id )
        }
    }

    if(action.type === 'restart-app'){
        return{
            activities: [],
            activeId: ''
        }
    }

    return state

}