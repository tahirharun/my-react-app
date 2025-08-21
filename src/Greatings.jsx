import Car from "./car";



function Greatings (props)  {
    const carData= {name: 'Toyota', year: 2004, model:'Allion'}
  return (
    <> 
      <h1>Hello, {props.name}</h1>
      <h1>Hello, {props.name}</h1>
      <Car brand={carData} />
    </>
  

  )
} 
export default Greatings 
