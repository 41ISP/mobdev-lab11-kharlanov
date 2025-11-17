import {createBrowserRouter} from "react-router-dom"
import BreedPage from "../pages/BreedPage/BreedPage";



export const router = createBrowserRouter([
    {
        path: "/",
        element: <BreedPage />
    },

])