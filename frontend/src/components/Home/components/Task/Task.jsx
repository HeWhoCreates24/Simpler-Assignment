import { Link } from "react-router-dom";

function Task({title, link, imageUrl}) {
    return ( 
        <section className="task">
            <div className="task-header" >
                <h2>
                    {title}
                </h2>
                {
                    link?
                    <Link to={link} className="link">View</Link>:
                    <></>
                }
            </div>
            <div className="img-container">
                <img src={imageUrl} alt="" />
            </div>
        </section>
     );
}

export default Task;