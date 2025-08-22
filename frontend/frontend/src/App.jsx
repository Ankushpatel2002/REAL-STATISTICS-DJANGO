import React from 'react'
import Navbar from './component/navbar'
import Home from './Page/Home'
import City from './Page/City'
import Property from './Page/Property'
import CityAdmin from './Page/CityAdmin'
import PropertyAdmin  from './Page/PropertyAdmin'
import {BrowserRouter, Routes,Route} from 'react-router-dom'

function App() {
  return (
    <div>
      <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path ="/" element= {<Home/>} />
        <Route path ="/City" element= {<City/>} />
        <Route path ="/Property" element= {<Property/>} />
        <Route path ="/CityAdmin" element= {<CityAdmin/>} />
        <Route path ="/PropertyAdmin" element= {<PropertyAdmin/>} />
      </Routes>
      </BrowserRouter>
      </div>
  )
}

export default App