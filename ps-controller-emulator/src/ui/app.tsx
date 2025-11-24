import React, { useState, useEffect } from 'react';

interface ControllerState {
  buttons: { [key: string]: boolean };
  axes: { [key: string]: number };
}

const App: React.FC = () => {
  const [controllerState, setControllerState] = useState<ControllerState>({
    buttons: {},
    axes: {},
  });

  useEffect(() => {
    // No need to import ipcRenderer here.
    // The preload script handles the communication.
    window.electronAPI.onControllerStateUpdate((event, state) => {
      setControllerState(state);
    });
  }, []);

  return (
    <div style={{ fontFamily: 'sans-serif', padding: '20px' }}>
      <h1>PS Controller Emulator</h1>

      <div style={{ display: 'flex' }}>
        <div style={{ marginRight: '50px' }}>
          <h2>Buttons</h2>
          <pre>{JSON.stringify(controllerState.buttons, null, 2)}</pre>
        </div>
        <div>
          <h2>Axes</h2>
          <pre>{JSON.stringify(controllerState.axes, null, 2)}</pre>
        </div>
      </div>

      {/* Placeholder for the controller visual */}
      <div style={{ marginTop: '30px', width: '400px', height: '300px', border: '1px solid #ccc', borderRadius: '10px', position: 'relative', background: '#f0f0f0' }}>
         <p style={{ textAlign: 'center', paddingTop: '130px', color: '#888' }}>Controller Visual Placeholder</p>
         {/* Example of a visual button */}
         <div style={{
             position: 'absolute',
             bottom: '50px',
             right: '80px',
             width: '30px',
             height: '30px',
             borderRadius: '50%',
             background: controllerState.buttons?.X ? 'lightblue' : 'grey'
         }}></div>
      </div>
    </div>
  );
};

export default App;
