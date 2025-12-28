import { useEffect, useMemo} from "react"
import Form from "./components/Form"
import ActivityList from "./components/ActivityList"
import CalorieTracker from "./components/CalorieTracker"
import { useActivity } from "./hooks/useActivity"

function App() {
 
 const {state, dispatch} = useActivity();

  useEffect(() => {
    localStorage.setItem('activities', JSON.stringify(state?.activities))


  }, [state?.activities])

  const disabled = useMemo(() => state?.activities.length, [state?.activities])

  return (
    <>
      <header className="bg-lime-600 py-3">
        <div className="max-w-4xl mx-auto flex justify-between">
          <h1 className="text-center text-lg font-bold text-white uppercase">
            Contador de Calorias
          </h1>
          <button
            className="p-2 uppercase bg-gray-700 text-white text-xs hover:bg-gray-900 rounded-lg disabled:opacity-10 cursor-pointer"
            disabled={!disabled}
            onClick={() => dispatch({ type: 'restart-app' })}
          >
            Reiniciar app
          </button>
        </div>

      </header>

      <section className="bg-lime-500 py-20 px-5">
        <div className="max-w-4xl mx-auto">
          <Form />
        </div>

      </section>

      <section>
        <CalorieTracker />
      </section>


      <section className="p-10 mx-auto max-w-4xl">
        <ActivityList />
      </section>


    </>
  )
}

export default App
