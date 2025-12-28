import {createContext, Dispatch} from "react"
import { ActivityActions,  ActivityState } from "../reducers/activity-reducer"

 type activityContextProps = {
    state: ActivityState
    dispatch: Dispatch<ActivityActions>
    CaloriesConsumed: number
    CaloriesBurned: number
    CaloriesTotal: number
      
}

export const ActivityContext = createContext<activityContextProps>(null!)

