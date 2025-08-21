import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <div className="container"> 
    
     <div className='mainheading'>
      <h1>Todo App</h1>
     </div>
     
     <div classroom="row">
     <div classname="col-md-4"><div class="mb-3">
  <label for="exampleFormControlInput1" class="form-label">Email address</label>
  <input type="email" class="form-control" id="exampleFormControlInput1" placeholder="name@example.com"/>
</div></div>
     <div classname="col-md-4">2</div>
     <div classname="col-md-4">3</div>
     </div>
</div>
    </>
  )

}

export default App
