import { Route, Routes } from "react-router-dom"
import Mainlayout from "../Layouts/Mainlayout"
import Homepage from "../Pages/Homepage"
import Myaccountlayout from "../Layouts/Myaccountlayout"
import { MyAccount } from "../Pages/MyAccount"



const Approute = () => {
    return (
        <Routes>
            <Route path="/" element={<Mainlayout />}>
                <Route index element={<Homepage />} />


            </Route>

            <Route path="/my-account" element={<Myaccountlayout />}>
                <Route index element={<MyAccount />} />


            </Route>


        </Routes>

    )
}

export default Approute