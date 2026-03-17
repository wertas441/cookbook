import {BrowserRouter, Routes, Route} from 'react-router-dom';
import HomePage from "../pages/Home.tsx";
import CreamyMushroomPaste from "../pages/CreamyMushroomPaste.tsx";
import CurriedChicken from "../pages/CurriedСhicken.tsx";
import PastaBolognese from "../pages/PastaBolognese.tsx";
import RusticPotatoes from "../pages/RusticPotatoes.tsx";
import SweetAndSourChicken from "../pages/SweetAndSourChicken.tsx";

export default function App() {

    return (
        <BrowserRouter>
            <Routes>
                <Route path={`/`} element={ <HomePage /> } />

                <Route path={`/creamy-mushroom-paste`} element={ <CreamyMushroomPaste /> } />
                <Route path={`/curried-chicken`} element={ <CurriedChicken /> } />
                <Route path={`/pasta-bolognese`} element={ <PastaBolognese /> } />
                <Route path={`/rustic-potatoes`} element={ <RusticPotatoes /> } />
                <Route path={`/sweet-and-sour-chicken`} element={ <SweetAndSourChicken /> } />
            </Routes>
        </BrowserRouter>
    )
}