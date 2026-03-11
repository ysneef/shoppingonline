import React, { Component } from 'react';
import banner from './banner-admin.png';

class Home extends Component {
  render() {
    return (
      <div className="align-center">
        <h2 className="text-center">ADMIN HOME</h2>
        <img src={banner} width="800" height="600" alt="Banner" />
      </div>
    );
  }
}
export default Home;