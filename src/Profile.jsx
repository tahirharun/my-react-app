function Profile({user}){
    return (
        <>
        <h2>{user.name}</h2>
        <p>{user.age}</p>
        <p>{user.gender}</p>
        </>
    )
}
export default Profile