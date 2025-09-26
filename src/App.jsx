import { Suspense } from "react"
import Countries from "./components/Countries/Countries"

const countriesPromise = fetch('https://restcountries.com/v3.1/all?fields=name,flags')
  .then(res => res.json())


function App() {

  return (
    <div>
      <Suspense fallback={<p>....loading.....</p>}>
        <Countries countriesPromise={countriesPromise}></Countries>
      </Suspense>
    </div>
  )
}

export default App
