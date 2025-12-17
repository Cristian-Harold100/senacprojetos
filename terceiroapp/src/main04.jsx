import {createRoot} from 'react-dom/client'

function Car () { 
    return  ( 
    <>
      <h1> Meu carro </h1>
     <p>meu carro possui a potência de {208 * 1.36} cavalos </p>
    </>
)
}
createRoot(document.getElementById('root')).render(
    <Car/>
)