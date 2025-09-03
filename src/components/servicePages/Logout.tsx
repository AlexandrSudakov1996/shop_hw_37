
import { Button } from '@mui/material';
import {resetAuthUser} from "../../redux/slices/authSlice.ts";
import {useDispatch} from "react-redux";
const Logout = () => {
    const dispatch = useDispatch();

    const handleLogout = () => {
        dispatch(resetAuthUser());
    };

    return (
        <Button variant="outlined" color="secondary" onClick={handleLogout}>
            Logout
        </Button>
    );
};

export default Logout;
