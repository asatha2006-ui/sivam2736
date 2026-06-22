import {createcontext, useContext, useState} from "react";
import Axios from "axios";
import { UNSAFE_WithComponentProps } from "react-router-dom";
const Authcontext = createContext();

export const AuthcontextProvider = ({children}) => {
    const [auth, setAuth] = useState(null);
    const [loading,setloading] = useState(true);

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const res = await Axios.get("/api/Auth/refresh",{
                    withcredentials: true
                })
                setAuth({ accessToken: res.data.accessToken ,role: res.data.role});
            } catch (error) {
                setauth(null);
               
            } finally {

                setloading(false);
            }

        }
        checkAuth();

    },{})
    

    return (<Authcontext.provider value={{auth,setauth,loading}}>
        {children}
    </Authcontext.provider>
    );




}
export const useAuth = () => useContext(Authcontext);