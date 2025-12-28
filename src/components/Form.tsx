import { useState, ChangeEvent, FormEvent, useEffect } from "react"
import { categories } from "../data/categories"
import { Activity } from "../types"
import { v4 as uuidv4 } from 'uuid'
import { useActivity } from "../hooks/useActivity"



const Form = ( ) => {

  const {dispatch, state} = useActivity()

    const initialState = {
        id: uuidv4(),
        category: 1,
        name: '',
        calories: 0
    }

    const [activity, setActivity] = useState<Activity>(initialState)

    useEffect(() => {
  
        if(state.activeId){
            const SelectActivId = state.activities.filter(activ => activ.id === state.activeId)[0]
          setActivity(SelectActivId)
        }
    }, [state.activeId])
    

    const handleChange = (e: ChangeEvent<HTMLSelectElement> | ChangeEvent<HTMLInputElement>) => {


        //se pregunta si el id es alguno de estos dos entonces se convierta el valor en numero = +
        const isNumberField = ['category', 'calories'].includes(e.target.id)

        setActivity({
            ...activity,
            [e.target.id]: isNumberField ? +e.target.value : e.target.value
        })
    }
    const isValidActivity = () => {
        const { name, calories } = activity;

        return name.trim() === '' || calories === 0
    }

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        dispatch({ type: "save-activity", payload: { newActivity: activity } })
        //para recetear el formulario
        setActivity({ ...initialState, id: uuidv4() })
    }
    return (
        <form className="space-y-5 bg-white shadow p-10 rounded-lg"
            onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-3">
                <label htmlFor="category" className="font-bold">Categoria</label>
                <select
                    className="border border-slate-300 p-2 rounded-lg w-full bg-white"
                    id="category"
                    value={activity.category}
                    onChange={handleChange}
                >
                    {
                        categories.map(category => (
                            <option key={category.id} value={category.id}
                            >
                                {category.name}
                            </option>
                        ))
                    }
                </select>
            </div>

            <div className="grid grid-cols-1 gap-3">
                <label htmlFor="name" className="font-bold">Actividad</label>
                <input
                    id="name"
                    type="text"
                    className="border border-slate-300 p-2 rounded-lg"
                    placeholder="Ej. Comida, Jugo de Naranja, Ensalda, etc.."
                    value={activity.name}
                    onChange={handleChange}
                />
            </div>

            <div className="grid grid-cols-1 gap-3">
                <label htmlFor="calories" className="font-bold">Calorias</label>
                <input
                    id="calories"
                    type="number"
                    className="border border-slate-300 p-2 rounded-lg"
                    placeholder="Calorias: 300, 50, etc.."
                    value={activity.calories === 0 ? '' : activity.calories}
                    onChange={handleChange}
                />
            </div>

            <input type="submit"
                className="bg-gray-900 hover:bg-gray-700 text-white uppercase w-full p-2 font-bold cursor-pointer disabled:opacity-15"
                value={activity.category === 1 ? 'guardar comida' : 'guardar ejercicio'}
                disabled={isValidActivity()} //se le pone () para que mande a llamar la funcion cuando se corre el programa
            />

        </form>
    )
}

export default Form
