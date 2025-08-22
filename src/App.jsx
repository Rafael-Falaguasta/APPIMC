import Header from "./components/Header"
import "./css/global.css"
import "./css/estilo.css"
import { useState, useEffect } from "react"
function App() {

const [peso,setPeso]=useState (0)
const [altura,setAltura]=useState(0)
const [resultado,setResultado]=useState(0)
const [mostrarResultado,setResultado]=useState(false)


//FUNÇÃO IMC

const calcularImc=()=>{
  const imc = peso /(altura*altura)
  return setResultado(imc.toFixed(2))
}
useEffect(()=>{
  resultado > 0 ? setMostrarResultado(true) : setMostrarResultado(false)
},[resultado])




  return (
    <div className="container">
      <div className="box">
      <Header/>
      <form>
        <div>
          <label htmlFor="altura"><span className="span">(exemplo: 1.80)</span></label>
          <input type="number" id="altura" placeholder="Digite sua Altura"
          onBlur={({target})=>setAltura(parseFloat(target.value))}/>
        </div>

        <div>
          <label htmlFor="peso"><span className="span">(exemplo: 80Kg)</span></label>
          <input type="number" id="peso" placeholder="Digite sua Peso"
          onBlur={({target})=>setPeso(parseFloat(target.value))}/>
        </div>

        <button onClick={calcularImc}Calcular></button>

      </form>
    </div>
    {/* MOSTRA O RESULTADO AO DIGITAR A ALTURA E O PESO */}
    {mostrarResultado &&(
      <Resultado resultado ={resultado}/>
    )}
    </div>
  )
}

export default App
