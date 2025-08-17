import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup({setUsers}) {

    const [formData, setFormData] = useState({
        fullname: "",
        email: ""
    })

    const navigate = useNavigate()

    const handleSubmit = (evt) => {
        evt.preventDefault()
        setUsers((prev) => ([
            {
            id: crypto.randomUUID(),
            name: formData.fullname,
            email: formData.email
        },
        ...prev
        ]))
        navigate("/users")
    }

    const handleChange = (evt) => {
        let id = evt.target.id
        setFormData((prev) => (
            {
                ...prev,
                [id]: evt.target.value
            }
        ))
    }

    return ( 
        <div className="page" >
            <h1>Sign Up</h1>
            <form action="#" method="post" onSubmit={handleSubmit} className="form">
                <div>
                    <label htmlFor="fullname">Full Name</label>
                    <input type="text" name="fullname" id="fullname" placeholder="eg. Jane Doe"
                    value={formData.fullname} onChange={handleChange}
                    required/>
                </div>
                <div>
                    <label htmlFor="email">Email</label>
                    <input type="email" name="email" id="email" placeholder="eg. janedoe123@gmail.com"
                    value={formData.email} onChange={handleChange}
                    required/>
                </div>
                <div>
                    <label htmlFor="password">Password</label>
                    <input type="password" name="password" id="password" placeholder="eg. janedoe123" requiredS/>
                </div>
                <div>
                    <button type="submit">Sign Up</button>
                </div>
            </form>
        </div>
     );
}

export default Signup;