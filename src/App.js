import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import * as bootstrap from 'bootstrap';
import NavBar from './components/NavBar/NavBar';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import PrayerTimes from './pages/PrayerTimes/PrayerTimes';
import Azkar from './pages/Azkar/Azkar';

function App() {
  // JSX
  return (
    <>
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path='/prayer-times' element={<PrayerTimes />}/>
          <Route path='/azkar' element={<Azkar type="فضل الذكر"/>}/>
          <Route path='/azkar/أذكار-الصباح' element={<Azkar type="أذكار الصباح"/>}/>
          <Route path='/azkar/أذكار-المساء' element={<Azkar type="أذكار المساء"/>}/>
          <Route path='/azkar/أذكار-الاستيقاظ' element={<Azkar type="أذكار الاستيقاظ"/>}/>
          <Route path='/azkar/أذكار-النوم' element={<Azkar type="أذكار النوم"/>}/>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
