import { Route, Routes } from 'react-router-dom';
import './App.css';
import Header from './Components/Header';
import Homepage from './Components/Homepage';
import NewinPage from './Components/NewinPage';
import Womenpage from './Components/Womenpage';
import Registrationpage from './Components/Registrationpage';
import Menpage from './Components/Menpage';
import Footer from './Components/Footer';
import Loginpage from './Components/Loginpage';
import Accessories from './Components/Accessories';

function App() {
  return (
    <>


      <Header />
      <Routes>
        <Route path='/' element={<Homepage />} />
        <Route path='/Homepage' element={<Homepage />} />
        <Route path='/Registrationpage' element={<Registrationpage />} />
        <Route path='/NewinPage' element={<NewinPage />} />
        <Route path='/Womenpage' element={<Womenpage />} />
        <Route path='/Menpage' element={<Menpage />} />
        <Route path='/Loginpage' element={<Loginpage />} />
        <Route path='/Accessories' element={<Accessories/>} />

      </Routes>
      <Footer />


    </>
  );
}

export default App;
