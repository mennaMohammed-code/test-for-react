import"../node_modules/bootstrap/dist/css/bootstrap.min.css"
import"../node_modules/bootstrap/dist/js/bootstrap.min.js"

import Test from "./Comonant/Test/Test.jsx"

function App() {
  return (
    <>
  <Test currency={`L.E`} val={500}/>
  <hr />
   <Test currency={`$`} val={700}/>
    </>
  )
}

export default App
