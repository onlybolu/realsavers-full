import axios from "axios";
import { Base_url } from "./baseurl";
import { useUser } from "../hooks/usestore";

import { useEffect } from "react";

const useFetchProfile = () => {
    const { setUser } = useUser();

    useEffect(() => {
        const fetchData = async () => {
            const token = localStorage.getItem("token");
            console.log(token)
            console.log("Authorization Header:", `Bearer ${token}`);
            try {
                const response = await axios.get(`${Base_url}/auth/user`, {
                    headers: {
                        "Content-Type": "application/json",
                        Accept: "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                });
                if (response.status === 200) {
                    setUser(response.data.data);
                }
            } catch (err) {
                console.log("Error fetching profile data:", err);
            }
        };

        fetchData();
    }, [setUser]);
};

export default useFetchProfile;