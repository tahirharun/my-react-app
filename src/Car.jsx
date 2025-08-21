import Form from "./Form"
function Car({brand}){
    return(
        <>
        <h2>{brand.name}</h2>
        <p>{brand.model}</p>
        <p>{brand.year}</p>
        <Form/>
        </>
    )
    }
export default Car 