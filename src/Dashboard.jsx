import styled from 'styled-components'
function Dashboard({username, onLogout}){



    const Button = styled.button `
    background-color: #040484ff;
    border-radius: 10px;
    cursor:pointer;
    boarder: none;

    `  
    
    return(
        <div>
            <h2>welcome, {username}</h2>
            <p>This is your dashboard. you can have your features here</p>
            <Button onClick={onLogout}>Logout</Button>
        </div>   
    );
   



}
export default Dashboard