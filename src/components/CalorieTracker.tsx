import CalorieDisplay from "./CalorieDisplay"
import { useActivity } from "../hooks/useActivity"


const CalorieTracker = () => {

    const { CaloriesBurned, CaloriesConsumed, CaloriesTotal } = useActivity();

    return (
        <>
            <div className="bg-black" >
                <h1 className=" text-3xl text-white  text-center  font-bold" >Resumen de Calorias</h1>
                <div className="flex flex-col items-center md:flex-row md:justify-around gap-5 ">
                    <CalorieDisplay
                        calories={CaloriesConsumed}
                        text={'Consumidas'}
                    />
                    <CalorieDisplay

                        calories={CaloriesBurned}
                        text={"Quemadas"}
                    />
                    <CalorieDisplay
                        calories={CaloriesTotal}
                        text={'Diferencia'}
                    />

                </div>
            </div>


        </>
    )
}

export default CalorieTracker
