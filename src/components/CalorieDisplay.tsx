

type CalorieDisplayprops = {
    calories: number,
    text: string
}

const CalorieDisplay = ({ calories, text } : CalorieDisplayprops) => {

    return (
        <>
            <p className="text-white font-bold rounded-full grid grid-cols-1 gap-3 text-center p-5 px-30">
                <span className=" text-orange text-4xl  ">{calories} </span>
                {text}
            </p>
        </>
    )
}

export default CalorieDisplay
