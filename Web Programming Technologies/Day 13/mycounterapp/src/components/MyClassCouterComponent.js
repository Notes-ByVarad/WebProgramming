import React,{Component} from 'react'
class MyClassCounterComponent extends Component{
    constructor(props){
        super(props);
        console.log("in class constructor")
        this.state={
            count:0,
            name:"Kishori"
        }
       // this.incrementcounter=this.incrementcounter.bind(this);
    }
    /*incrementcounter(){

    }*/
   decrement=()=>{
    this.setState({...this.state,count:this.state.count>0?this.state.count-1:0},()=>{
        console.log(this.state)
    })
   }
    incrementcounter=()=>{
        this.setState({...this.state,count:this.state.count+1},()=>{
                console.log(this.state);
        })
        /*this.setState((prevstate)=>{
            this.setState({...prevstate,count:prevstate.count+1
        })},()=>{
                console.log(this.state);
        })*/

    }
    resetcounter=()=>{
        this.setState({...this.state,count:this.props.cnt})
    }
    render(){
        console.log("in class render function")
        return(
            <div>
                <button type="button" name="inc" id="inc" onClick={this.incrementcounter}>Increment counter</button>

                <button type="button" name="dec" id="dec" onClick={this.decrement}>Decrement counter</button>

                <button type="button" name="resetbtn" id="resetbtn" onClick={this.resetcounter}>Reset counter</button>

                {this.state.count>0?  <h3>You clicked <span>{this.state.count}</span> times</h3>:""}
                
               
            </div>
        )
    }
}

export default MyClassCounterComponent;