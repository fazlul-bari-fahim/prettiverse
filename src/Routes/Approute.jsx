import { Route, Routes } from "react-router-dom"
import Mainlayout from "../Layouts/Mainlayout"
import Homepage from "../Pages/Homepage"



const Approute = () => {
    return (
        <Routes>
            <Route path="/" element={<Mainlayout />}>
                <Route index element={<Homepage />} />


            </Route>


        </Routes>

    )
}

export default Approute