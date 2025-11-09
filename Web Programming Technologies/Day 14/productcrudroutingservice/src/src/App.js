import logo from './logo.svg';
import './App.css';
import {Routes,Route,Navigate} from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.css'
import MyFooter from './components/MyFooter';
import MyHeader from './components/MyHeader'
import MainNavBar from './components/MainNavBar';

import ProductTable from './pages/ProductTable';
import ProductForm from './pages/ProductForm';

import HomeComponent from './pages/HomeComponent';
import AboutUs from './pages/AboutUs';
import ProductEdit from './pages/ProductEdit';

import ProductDetails from './pages/ProductDetails';
function App() {
  return (
    <div>
      <MyHeader></MyHeader>
      <MainNavBar></MainNavBar>
       <Routes>
         <Route path="/" element={<Navigate replace to="/home"></Navigate>}></Route>

         <Route path="/home" element={<HomeComponent></HomeComponent>}></Route>

         <Route path="/table" element={<ProductTable></ProductTable>}>
             <Route path="details/:pid" element={<ProductDetails></ProductDetails>}></Route>
         
         </Route>
         <Route path="/edit/:pid" element={<ProductEdit></ProductEdit>}></Route>

         <Route path="/form" element={<ProductForm></ProductForm>}></Route>

         <Route path="/aboutus" element={<AboutUs></AboutUs>}></Route>
       </Routes>
      <MyFooter></MyFooter>
    </div>
  );
}

export default App;
