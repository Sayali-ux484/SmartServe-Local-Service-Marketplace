import api from "./api";

export const createBooking = (booking) => {

    return api.post(

        "/bookings/create",

        booking,

        {

            headers: {

                Authorization:
                    "Bearer " + localStorage.getItem("token")

            }

        }

    );

};

export const getUserBookings = (email) => {

    return api.get(

        "/bookings/user/" + email,

        {

            headers: {

                Authorization:
                    "Bearer " + localStorage.getItem("token")

            }

        }

    );

};