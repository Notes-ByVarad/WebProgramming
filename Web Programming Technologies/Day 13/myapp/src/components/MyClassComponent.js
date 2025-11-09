import React,{Component} from 'react';
class MyClassComponent extends Component{
    constructor(props){
        super(props)
        this.state={
            id:34,
            addr:"baner"
        }

    }
   render(){
      return(
      <div><h1>Hello from class component {this.props.size}</h1>
      <h2>welcome to class component {this.props.name}</h2>
      </div>)
   }
}
export default MyClassComponent