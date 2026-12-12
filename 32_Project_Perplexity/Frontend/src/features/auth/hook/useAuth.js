import { useDispatch } from "react-redux";
import { register, login, getMe } from "../service/auth.api";
import { setUser, setLoading, setError } from "../auth.slice";

export function useAuth() {

    const dispatch = useDispatch()

    async function handleRegister({username, email, password}) {
        try {
            dispatch(setLoading(true))
            const data = await register({username, email, password})
        } catch (error) {
            dispatch(setError(error.response?.data?.message || "registration failed"))
        } finally {
            dispatch(setLoading(false))
        }
    }

    async function handleLogin({ identifier, password}) {
        try {
            dispatch(setLoading(true))
            const data = await login({ identifier, password})
            dispatch(setUser(data.user))
        } catch (error) {
            dispatch(setError(error.response?.data?.message || "login failed"))
        } finally {
            dispatch(setLoading(false))
        }
    }

    async function handleGetMe() {
        try {
            dispatch(setLoading(true))
            const data = await getMe()
            dispatch(setUser(data.user))
        } catch (error) {
            if (error.response?.status === 401) {
                    dispatch(setUser(null));
                    dispatch(setError(null));
            } else {
                const message = error.response?.data?.message;
                dispatch(setError(
                    typeof message === "string"
                        ? message
                        : error instanceof Error
                            ? error.message
                            : "Unable to load user"
            ));
    } } finally {
            dispatch(setLoading(false))
        }
    }

    return { handleGetMe, handleLogin, handleRegister }
}