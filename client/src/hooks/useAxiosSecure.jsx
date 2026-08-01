import axios from "axios";
import { useEffect } from "react";
import useAuth from "./useAuth";
import { useNavigate } from "react-router-dom";

const axiosSecure = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000',
    withCredentials: true,
})

let isAxiosInterceptorConfigured = false;

const useAxiosSecure = () => {
    const { logOut } = useAuth()
    const navigate = useNavigate()

    useEffect(() => {
        if (isAxiosInterceptorConfigured) return

        axiosSecure.interceptors.request.use(
            (config) => {
                try {
                    const token = localStorage.getItem('volunteer-link-token')
                    if (token) {
                        config.headers = config.headers || {}
                        config.headers.Authorization = `Bearer ${token}`
                    }
                } catch {
                    // ignore
                }
                return config
            },
            (error) => Promise.reject(error)
        )

        axiosSecure.interceptors.response.use(
            (res) => res,
            async (error) => {
                console.log('Error from axios', error.response)
                if (error.response?.status === 401 || error.response?.status === 403) {
                    await logOut()
                    navigate('/login')
                }
                return Promise.reject(error)
            }
        )

        isAxiosInterceptorConfigured = true
    }, [logOut, navigate])

    return axiosSecure
}

export default useAxiosSecure;
