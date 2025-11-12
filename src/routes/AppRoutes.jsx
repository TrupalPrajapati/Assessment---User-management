import React from "react";
import { Routes, Route } from "react-router-dom";
import { authRoutes, webRoutes } from "./routes";
import Wrapper from "../components/Wrapper";

const AppRoutes = () => {
    return (
        <Routes>
            {/* AUTH ROUTES */}
            <Route element={<Wrapper/>}>
                {authRoutes.map(({ path, element: Element, name }) => (
                    <Route key={name} path={path} element={<Element />} />
                ))}
            </Route>

            {/*WEB ROUTES */}
            <Route element={<Wrapper />}>
                {webRoutes.map(({ path, element: Element, name }) => (
                    <Route key={name} path={path} element={<Element />} />
                ))}
            </Route>
            
        </Routes>
    );
};

export default AppRoutes;
