import React, { useState } from 'react';
import { SketchPicker } from 'react-color';
import ColorPicker from './component/ColorPicker';
import Interval from './component/Interval';
import './App.css';

function App() {
  const [pickColor, setPickColor] = useState('#fff');

  const handleColor = (color) => {
    setPickColor(color.hex);
  }

  const onChange = e => {
    setPickColor(e.target.value);
  }

  return (
    <div className="App">
      <h1>My Color</h1>
      <SketchPicker 
        color={pickColor}
        onChangeComplete={handleColor}
      />
      <input type='text' value={pickColor} onChange={onChange}/>
      <input type='color' value={pickColor} onChange={onChange} />
      <Interval />
    </div>
  );
}

export default App;
