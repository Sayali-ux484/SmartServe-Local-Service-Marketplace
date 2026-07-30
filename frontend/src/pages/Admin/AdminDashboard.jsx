import { useEffect, useState } from "react";
import { getAllUsers } from "../../services/userService";
import { getAllBookings } from "../../services/bookingService";

function AdminDashboard() {

    const [users, setUsers] = useState([]);
    const [bookings, setBookings] = useState([]);

    useEffect(() => {

        loadUsers();
        loadBookings();

    }, []);

    const loadUsers = async () => {

        try {

            const response = await getAllUsers();

            setUsers(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    const loadBookings = async () => {

        try {

            const response = await getAllBookings();

            setBookings(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <div style={{ padding: "40px" }}>

            <h1>Admin Dashboard</h1>

            {/* Users Section */}

            <h2>Registered Users</h2>

            {

                users.length === 0 ?

                    <h3>No Users Found</h3>

                    :

                    users.map((user) => (

                        <div
                            key={user.id}
                            style={{
                                border: "1px solid #ddd",
                                padding: "20px",
                                marginBottom: "20px",
                                borderRadius: "10px"
                            }}
                        >

                            <h3>{user.name}</h3>

                            <p><b>Email :</b> {user.email}</p>

                            <p><b>Role :</b> {user.role}</p>

                        </div>

                    ))

            }

            <hr style={{ margin: "40px 0" }} />

            {/* Bookings Section */}

            <h2>All Bookings</h2>

            {

                bookings.length === 0 ?

                    <h3>No Bookings Found</h3>

                    :

                    bookings.map((booking) => (

                        <div
                            key={booking.id}
                            style={{
                                border: "1px solid #ddd",
                                padding: "20px",
                                marginBottom: "20px",
                                borderRadius: "10px"
                            }}
                        >

                            <h3>{booking.serviceName}</h3>

                            <p><b>User :</b> {booking.userEmail}</p>

                            <p><b>Address :</b> {booking.address}</p>

                            <p><b>Booking Date :</b> {booking.bookingDate}</p>

                            <p><b>Price :</b> ₹{booking.price}</p>

                            <h3>Status : {booking.status}</h3>

                        </div>

                    ))

            }

        </div>

    );

}

export default AdminDashboard;