import React, { Component } from 'react'

export default class Test extends Component {
 state={
  name:"Menna",
age:21,
balance:2500,
 }
 increasebalance=(x)=>{
this.setState({balance:this.state.balance+x
})
 }
 changename=(str)=>{
this.setState({name:str})
 }
  render() {
    return (
      <div className="text-center">
         <h3 style={{color:"#1ec90aff"}}>Hi from class componant</h3>
      <div class="mb-3 ">
  <label htmlFor="name" className="form-label">Name : </label>
  <input type="text" className="form-control" id="name"
  onKeyUp={(e)=>{this.changename(e.target.value)}}/>
   </div>
   <h4 >Your name is : <span style={{color:"#23c564ff"}}>{this.state.name}</span></h4>
   <h4 style={{}}>Your age is : {this.state.age}</h4>
   <h4>Your balance is : <span style={{color:" #1b9b1fff"}}>{this.state.balance}{this.props.currency}</span></h4>
   <button type="button" class="btn btn-success"
   onClick={()=>{this.increasebalance(this.props.val)}}>Increase</button>
    </div>
    )
  }
}
