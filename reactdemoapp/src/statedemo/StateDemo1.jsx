import React, { Component } from 'react'

export default class StateDemo1 extends Component 
{
    // component's initialization
   constructor()
   {
     super()
     this.state ={id:100,name:"RAM",age:40,gender:"male"} // object - key value pair
   }

    // arrow function

   change =  () => {
    //alert("Button Clicked")
      this.setState({id:"101",name:"FSAD",age:50,gender:"MALE"})
    }

  render() 
  {
    return (
      <div>
        <h3><u>State Demo in Class Component</u></h3>
        ID={this.state.id}<br/>
        NAME={this.state.name}<br/>
        AGE={this.state.age}<br/>
        GENDER={this.state.gender}<br/>
        <button onClick={this.change}>Change</button>
        <hr color="black"/>
      </div>
    )
  }
}