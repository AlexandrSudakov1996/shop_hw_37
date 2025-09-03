import type { NavItemType } from "../../utils/app-types.ts";
import { type FC } from "react";
import * as React from "react";
import {
    AppBar,
    Box,
    Tab,
    Tabs,
    Button,
    Tooltip,
    IconButton,
    Avatar,
    Menu,
    MenuItem,
    Toolbar,
    Typography,
} from "@mui/material";
import { Outlet, Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import type {RootState} from "..//../redux/store.ts";

type Props = {
    items: NavItemType[];
    showBackButton?: boolean;
};

const NavigationDesktop: FC<Props> = ({ items, showBackButton = false }) => {
    const [value, setValue] = React.useState(0);
    const navigate = useNavigate();
    const authUser = useSelector((state:RootState) => state.auth.authUser);

    const [anchorElUser, setAnchorElUser] = React.useState<null | HTMLElement>(null);

    const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
        setValue(newValue);
    };

    const handleBack = () => {
        navigate('/');
    };

    const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorElUser(event.currentTarget);
    };

    const handleCloseUserMenu = () => {
        setAnchorElUser(null);
    };

    return (
        <Box>
            <AppBar position="fixed" sx={{ backgroundColor: "lightcoral" }}>
                <Toolbar sx={{ justifyContent: "space-between" }}>
                    <Tabs value={value} onChange={handleChange}>
                        {items.map((item) => (
                            <Tab key={item.route} component={Link} to={item.route} label={item.title} />
                        ))}
                    </Tabs>

                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                        {showBackButton && (
                            <Button variant="outlined" color="inherit" onClick={handleBack}>
                                Back to main menu
                            </Button>
                        )}

                        <Tooltip title="Open settings">
                            <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                                <Avatar alt={authUser?.email || "User"} src="/static/images/avatar/2.jpg" />
                            </IconButton>
                        </Tooltip>
                        <Menu
                            anchorEl={anchorElUser}
                            open={Boolean(anchorElUser)}
                            onClose={handleCloseUserMenu}
                            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                            transformOrigin={{ vertical: "top", horizontal: "right" }}
                        >
                            <MenuItem disabled>
                                <Typography variant="body2">
                                    {authUser?.email || "Not signed in"}
                                </Typography>
                            </MenuItem>

                            <MenuItem onClick={() => navigate('/logout')}>
                                Logout
                            </MenuItem>
                        </Menu>

                    </Box>
                </Toolbar>
            </AppBar>


            <Box sx={{ mt: 8 }}>
                <Outlet />
            </Box>
        </Box>
    );
};

export default NavigationDesktop;