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

export const getPendingBookings = () => {

    return api.get(

        "/bookings/pending",

        {

            headers: {

                Authorization:
                    "Bearer " + localStorage.getItem("token")

            }

        }

    );

};

export const acceptBooking = (id) => {

    return api.put(

        "/bookings/accept/" + id,

        {},

        {
            headers: {
                Authorization: "Bearer " + localStorage.getItem("token")
            }
        }

    );

};

export const completeBooking = (id) => {

    return api.put(

        "/bookings/complete/" + id,

        {},

        {
            headers: {
                Authorization: "Bearer " + localStorage.getItem("token")
            }
        }

    );

};

export const getAllBookings = () => {

    return api.get("/bookings/all", {

        headers: {

            Authorization:
                "Bearer " + localStorage.getItem("token")

        }

    });

};