import React, { useState, useEffect } from "react";
import "./App.css";
const BaseURL = "http://localhost:8000";

function App() {

const fake = [
  {
      "id": 1,
      "name": "Hallway 78B - 18237",
      "pressure": 698
  },
  {
      "id": 2,
      "name": "Entry 5 - 9982",
      "pressure": 30
  },
  {
      "id": 3,
      "name": "Loading Dock Rear - 122344",
      "pressure": 664
  },
  {
      "id": 4,
      "name": "Hallway 9C - 234",
      "pressure": 233
  },
  {
      "id": 5,
      "name": "Vent 337AA - 3434",
      "pressure": 468
  }
];

  //create a state variable
  const [ValvePressure, setValvePressure] = useState([]);

  //fetch the data from the server once (useEffect)

  useEffect(() => {
    (async () => {
      // const response = await fetch(BaseURL + '/valves');
      // const data = await response.json();
      // setValvePressure(data.data);

        const eventSource = new EventSource(BaseURL + '/valves_push');
        console.log("event reqet open");

        eventSource.onmessage = (e) => {
          console.log(e);
          setValvePressure(JSON.parse(e.data));
        }

    })();
}, [])

  //update the view to use the state data
  return (
    <div>
      <table>
        <thead>
          <tr>
            <th>Valve</th>
            <th>Pressure</th>
          </tr>
        </thead>
        <tbody>

          {ValvePressure.map(valveData => 
          <tr key={valveData.id}>
            <td>{valveData.name}</td>
            
            {valveData.pressure > 500 ?
        <td className="danger">{valveData.pressure}</td>:

        valveData.pressure > 250 ?
          <td className="warning">{valveData.pressure}</td>:
  
          <td className="good">{valveData.pressure}</td>
      
            }
            {/* <td className="danger">{valveData.pressure}</td> */}
          </tr> 
          )}

        </tbody>
      </table>
    </div>
  );
}
export default App