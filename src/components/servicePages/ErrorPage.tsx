import {useEffect} from "react";
import {Paths} from "../../utils/paths.ts";
import {useLocation, useNavigate} from "react-router-dom";


const ErrorPage = () => {
    const navigate = useNavigate();
    const {pathname} = useLocation();
    useEffect(() => {
        if (pathname === `/${Paths.ERROR}`)
            navigate(Paths.HOME);
        else navigate(`/${Paths.ERROR}`);


    }, [])
    return (
        <div>
            <img style={{height: '90vh'}}
                 src="" alt="ERROR404"/>
            <h1>PAGE HOT FOUND</h1>
        </div>
    );
};

export default ErrorPage;