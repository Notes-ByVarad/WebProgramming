import logo from './logo.svg';
import './App.css';
import MyClassComponent from './components/MyClassComponent';
import MyFunctionComponent,{Test} from './components/MyFunctionalComponet';

function App() {
  let count=23;
  var ob={backgroundColor:"blue",color:"white"};
  return (
    <div className="App">
      <h1 style={{backgroundColor:"blue",color:"white"}}>Hello World!!</h1>
       <h2 style={ob}>Hello World!!</h2>
       <MyClassComponent size={count} name="Revati"></MyClassComponent>
       <MyFunctionComponent name="Kishori" id="12"></MyFunctionComponent>
       <MyFunctionComponent name="Rajan" id="100"></MyFunctionComponent>
       <Test></Test>
    </div>
  );
}

export default App;
