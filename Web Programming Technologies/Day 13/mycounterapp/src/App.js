import logo from './logo.svg';
import './App.css';
import MyHeader from './components/MyHeader';
import MyFooter from './components/MyFooter';
import MyClassCounterComponent from './components/MyClassCouterComponent'
import MyFunctionalCounterComponent from './components/MyFunctionalCounterComponent';

function App() {
  return (
    <div className="App">
      <MyHeader></MyHeader>
      <MyClassCounterComponent cnt="5"></MyClassCounterComponent>
      <MyFunctionalCounterComponent></MyFunctionalCounterComponent>
      <MyFooter></MyFooter>
    </div>
  );
}

export default App;
