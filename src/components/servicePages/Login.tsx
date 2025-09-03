
import SignIn from './templates/SignIn.tsx';
import { useDispatch } from 'react-redux';
import {setAuthUser} from "../../redux/slices/authSlice.ts";


const Login = () => {
    const dispatch = useDispatch();

    const handleLogin = (formData: { email: string; password: string }) => {
        dispatch(setAuthUser(formData));
    };

    return (
        <div>
            <SignIn onSubmit={handleLogin} />
        </div>
    );
};

export default Login;