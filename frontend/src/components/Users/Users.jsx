import UserCard from "./components/UserCard/UserCard";

function Users({users}) {
    return ( 
        <div className="users-page">
            <h1>Users</h1>
            <div className="users" >
                {
                    users.map(user => (
                        <UserCard key={user.id} name={user.name} email={user.email} />
                    ))
                }
            </div>
        </div>
     );
}

export default Users;