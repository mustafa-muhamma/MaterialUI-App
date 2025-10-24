import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import './App.css'
import Home from './components/Home';
import NotFoundPage from './components/MUI Components/NotFoundPage';
import { BrowserRouter, Route, Routes } from 'react-router';
import RegisterPage from './components/MUI Components/RegisterPage';

function App() {
  // here i create a navigate to navigate between pages but the actve buttons works properly
  //  but doesn't appear correctly cause of the router 
  // every link navigate to the not found page and the logo redirects to the home page

  // Second Task i replaced Home With RegisterPage and the navigation works correctly
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App
