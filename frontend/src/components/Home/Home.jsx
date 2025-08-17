import Task from "./components/Task/Task";

function Home() {
    return ( 
        <div className="home">
            <h1>Simpler Technologies</h1>
            <Task title="Navigation Bar" imageUrl="/navbar_1.png" />
            <Task title="Sign-Up Page" link="/signup" imageUrl="/signup_1.png" />
            <Task title="User-Card Component" link="/users" imageUrl="/users_1.png" />
        </div>
     );
}

export default Home;