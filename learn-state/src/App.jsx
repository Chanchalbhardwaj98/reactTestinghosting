// import React from 'react'
// import { useState } from 'react';

// const App = () => {
//   const [status, setStatus] = useState("");
//   const [item, setItem] = useState("");
//   const [time, setTime] = useState("");

//   return (
//     <div>
//       <form>
//         <label htmlFor="status">Status:</label>
//         <input type="text" id="status" name="status" required value={status} onChange={(e) => setStatus(e.target.value)}/>
//         <br /><br />

//         <label htmlFor="item">Item:</label>
//         <input type="text" id="item" name="item" required value={item} onChange={(e) => setItem(e.target.value)}/>
//         <br /><br />

//         <label htmlFor="time">Time:</label>
//         <input type="text" id="time" name="time" required value={time} onChange={(e) => setTime(e.target.value)}/>
//         <br /><br />
//       </form>

//       <h2>Entered Data:</h2>
//       <p>Status: {status}</p>
//       <p>Item: {item}</p>
//       <p>Time: {time}</p>
//     </div>
//   );
// };

// export default App;

import React from 'react'
import UnderstandUseEffect from './UnderstandUseEffect';
// import New from './New';
// import UnderstandState from './UnderstandState[1]'
// import Userform from './Userform';

const App = () => {
  return (
    <div>
      {/* <UnderstandState/> */}
      {/* <Userform/> */}
      {/* <New/> */}
      <UnderstandUseEffect/>
    </div>
  )
}

export default App;



