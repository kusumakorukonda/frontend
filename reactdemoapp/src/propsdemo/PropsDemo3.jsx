import React, { Component } from 'react'

export default class PropsDemo3 extends Component 

{


  render() {
    return (
      <div>
        <h3><u> Props Demo in Class Components</u> </h3>
        <h3><u> I am in Props Demo 3</u></h3>
        a={this.props.a}<br/>
      total={this.props.total}<br/> 
      flag={this.props.flag.toString()} <br/>
      EMP ID={this.props.emp.id}<br/>
      EMP NAME={this.props.emp.name}<br/>
      EMP AGE={this.props.emp.age}<br/>
      EMP GENDER={this.props.emp.gender}<br/>
      b={this.props.b} <br/>
      name={this.props.name}<br/>
      text={this.props.text} <br/>
       <hr color="black"/>
      </div>
    )
  }
}
