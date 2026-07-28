import { useState } from "react";
import { registerUser } from "../../services/authService";

function Register() {

    const [formData, setFormData] = useState({

        name: "",
        email: "",
        password: "",
        role: "USER"

    });

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response = await registerUser(formData);

            alert("Registration Successful");

            console.log(response.data);

        }

        catch (error) {

            console.log(error);

            alert("Registration Failed");

        }

    };

    return (

        <div>

            <h1>Register</h1>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="name"
                    placeholder="Enter Name"
                    value={formData.name}
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    value={formData.email}
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    value={formData.password}
                    onChange={handleChange}
                />

                <br /><br />

                <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                >

                    <option value="USER">
                        USER
                    </option>

                    <option value="PROVIDER">
                        PROVIDER
                    </option>

                    <option value="ADMIN">
                        ADMIN
                    </option>

                </select>

                <br /><br />

                <button type="submit">
                    Register
                </button>

            </form>

        </div>

    );

}

export default Register;