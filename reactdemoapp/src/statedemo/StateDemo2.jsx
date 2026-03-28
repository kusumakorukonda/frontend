import React, { Component } from 'react'

export default class StateDemo2 extends Component {

constructor()
    {
        super()
        this.state={count:0}
    }

    increment = () =>{
        this.setState({count: this.state.count+1 })
    }

    
    decrement = () =>{
        this.setState({count: this.state.count-1 })
    }


  render() {
    return (
      <div>
        <h3><u>Counter App using State Object </u></h3>
        <b>Count={this.state.count}  </b><br/>
        <button onClick={this.increment}>INCREMENT</button>
        <button onClick={this.decrement}>DECREMENT</button>
        <hr color="black"/>
      </div>
    )
  }
}
