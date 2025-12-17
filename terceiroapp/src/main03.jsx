import {createRoot} from 'react-dom/client'

function Carro () {
   const Modelo = "Impala"
   const Marca = "Chevrolet"
   return (
    <>
      <h2> Meu carro é um {Modelo} da marca {Marca}</h2>
    </>
   )
}
createRoot(document.getElementById('root')).render(
    <Carro/>
)