// src/App.tsx

// import { useCallback,  useState } from "react";
import { NavLink, Navigate, Route, Routes } from "react-router-dom";
import Main from "./pages/Main";
import Page1 from "./pages/Page1";
import Page2 from "./pages/Page2";
import "./App.css";
 
 

function App() {
	return (
		<>
			<div>Hello from Cloudflare Workers!</div>
			<nav className="card">
				<NavLink to="/">Main</NavLink>
				{" | "}
				<NavLink to="/page1">Page1</NavLink>
				{" | "}
				<NavLink to="/page2">page2</NavLink>
			</nav>


			<Routes> 
				<Route path="/" element={<Main      />} />
				<Route path="/page1" element={<Page1 />} />
				<Route path="/page2" element={<Page2 />} />
				<Route path="*" element={<Navigate to="/" replace />} />
			</Routes>
		</>
	);
}

export default App;
