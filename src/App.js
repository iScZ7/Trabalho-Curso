import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import './App.css'
 
import {Layout} from './components';
 
import { Homepage, Shoes, Contact, NotFound } from './pages';

function App() {
  return (
    <Router>
      <div className='App'>
        <Layout>
        <Routes>
          <Route path='/' element={<Homepage/>}/>
          <Route path='/contact' element={<Contact/>}/>
          <Route path='/tenis' element={<Shoes/>}/>
          <Route path='*' element={<NotFound/>}/>
        </Routes>
        </Layout>
      </div>
    </Router>
  )
}
 
export default App;