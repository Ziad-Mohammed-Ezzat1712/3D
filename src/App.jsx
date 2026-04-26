import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import './App.css';
import Home from './Components/Home/Home';
import GymDemo from './Components/GymDemo/GymDemo';
import HotelGymDemo from './Components/HotelGymDemo/HotelGymDemo';
let x = createBrowserRouter([
{index : true,element:<HotelGymDemo/> },

]

)
function App() {
 

  return (
    <>
   <RouterProvider router={x}></RouterProvider>
    </>
  )
}

export default App
