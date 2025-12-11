import React from 'react'
import ChildComponent from './ChildComponent.jsx';

const ParentComponent = () => {
  return (
    <div>
      <ChildComponent 
        email={"moni@gmail.com"} 
        skills={["html","css","js"]} 
        data={{ username: "MONIKA", password: "admin123@" }}
      />
      
      <div>
        <h1>This is Parent Component</h1>
      </div>
    </div>
  );
};

export default ParentComponent;
