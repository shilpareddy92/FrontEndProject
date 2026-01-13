import React from "react";

class Welcome extends React.Component {
  constructor() {
    super();
    //this.state = { count: 0 };//created the state
    //to manipulate the state we need a function
    this.state = { count: 0 };//this refers to Welcome object(currently)
    //this.state={count:0, showCount:true , text:'scaler'} we can have many varaiables like here
  }
  render() {
    return (
      <div>
        <p>Count:{this.state.count}</p>
        <button onClick={() => this.setState({ count: this.state.count + 1 })}>
          +
        </button>
        <button onClick={() => this.setState({ count: this.state.count - 1 })}>
          -
        </button>
        <button onClick={() => this.setState({ count: 0 })}>Reset</button>
      </div>
    );
  }
}

export default Welcome;
