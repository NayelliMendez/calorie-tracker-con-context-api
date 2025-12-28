import { categories } from "../data/categories"
import { Activity } from "../types"
import { PencilSquareIcon, XCircleIcon } from '@heroicons/react/24/outline'
import { useActivity } from "../hooks/useActivity"
import { useMemo } from "react"


const ActivityList = () => {

    const {dispatch, state} = useActivity();
    const {activities} = state

    const categoria = (id: Activity['category']) => {
        const res = categories.find(cat => cat.id === id)
        return res?.name
    }
    const isEmpty =  useMemo(() => activities.length === 0, [activities])

    return (

        <>
       
            <h2 className="text-4xl font-bold text-slate-900 text-center mb-5">
                Comida y Actividades
            </h2>

            { isEmpty ? <h2 className="text-center font-bold text-lime-500 uppercase">Comience con su registro de calorias</h2> :

                activities.map(activity => (
                    <div key={activity.id} className="p-5 flex justify-between shadow ">

                        <div className="space-y-2 relative">
                            <p className={`absolute -top-8 -left-8 uppercase font-bold text-white px-10 py-1 ${activity.category === 1 ? 'bg-green-500' : 'bg-orange-500'}`}>{categoria(+activity.category)}</p>
                            <p className="font-bold mt-4 text-l">{activity.name}</p>
                            <p className="text-lime-500 text-xl font-bold mb-15">{activity.calories} Calorias</p>
                        </div>


                        <div className="flex p-5">

                            <div className="flex gap-5 items-center mr-3">

                                <button
                                    onClick={() => dispatch({ type: "set-activeId", payload: { id: activity.id } })}>

                                    <PencilSquareIcon className="h-8 w-8 text-gray-800" />
                                </button>
                            </div>
                            <div className="flex gap-5 items-center">

                                <button
                                    onClick={() => dispatch({ type: "delete-activity", payload: { id: activity.id } })}>

                                    <XCircleIcon className="h-8 w-8 text-red-800" />
                                </button>
                            </div>


                        </div>

                    </div>

                ))
            }
        </>
    )
}

export default ActivityList
