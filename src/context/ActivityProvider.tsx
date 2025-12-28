import { ReactNode, useMemo, useReducer } from "react"
import { activityReducer, initialState } from "../reducers/activity-reducer"
import { ActivityContext } from "./ActivityContext"

type activityProviderProps = {
    children: ReactNode
}

export const ActivityProvider = ({ children }: activityProviderProps) => {
    const [state, dispatch] = useReducer(activityReducer, initialState)

    const CaloriesConsumed = useMemo(() => state.activities.reduce((total, activi) =>
        activi.category === 1 ? total + activi.calories : total, 0),
        [state.activities])

    const CaloriesBurned = useMemo(() => state.activities.reduce((total, activi) =>
        activi.category === 2 ? total + activi.calories : total, 0),
        [state.activities])

    const CaloriesTotal = useMemo(() => CaloriesConsumed - CaloriesBurned, [CaloriesConsumed, CaloriesBurned])

    return (
        <ActivityContext.Provider
            value={{
                state,
                dispatch,
                CaloriesConsumed,
                CaloriesBurned,
                CaloriesTotal,
            }}
        >
            {children}
        </ActivityContext.Provider>
    )
}