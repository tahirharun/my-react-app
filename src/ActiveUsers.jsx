const users = [
    { id: 1, name: "Alice", active: true },    { id: 2, name: "Bob", active: false },
    { id: 3, name: "Charlie", active: true },
];

function ActiveUsersList() {
    return (
        <>
        <ul>
            {users.filter(user => user.active).map(user => (
                <li key={user.id}>{user.name}</li>
            ))}
        </ul>
        <img src="public\images\football.jpg" alt="football"  width={400} height={200}/>
        </>
    );
}

export default ActiveUsersList