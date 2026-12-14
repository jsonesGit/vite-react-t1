// src/App.tsx

import { useState } from "react";
// import reactLogo from "./assets/react.svg";
// import viteLogo from "/vite.svg";
// import cloudflareLogo from "./assets/Cloudflare_Logo.svg";
// import honoLogo from "./assets/hono.svg";
import "./App.css";

function App() {
	const [count, setCount] = useState(0);
	const [name, setName] = useState("unknown");
	const [ip, setIp] = useState("unknown");

	function updateIp() {
		fetch("/api/getIp/")
			.then((res) => res.json() as Promise<{ ip: string }>)
			.then((data) => setIp(data.ip));
	}

	return (
		<>
			<div>
		   		 Hello from Cloudflare Workers!
			</div>
			<h1>Vite + React + Hono + Cloudflare</h1>


			<div className="card">
				<button
					onClick={() => {
						fetch("/api/collect/")
							.then((res) => res.json() as Promise<{ status: string }> )
							.then((data) => {
								console.log( " /api/collect/" +data.status);
								if (data.status === "ok") {
								    updateIp()
								}
							});
					 
					}  }
					aria-label="increment"
				>
				Collect IP
				</button>
				<p>
					current IP is {ip}	 
				</p>
			</div>
			<div className="card">
				<button
					onClick={() => setCount((count) => count + 1)}
					aria-label="increment"
				>
					count is {count}
				</button>
				<p>
					Edit <code>src/App.tsx</code> and save to test HMR
				</p>
			</div>
			<div className="card">
				<button
					onClick={() => {
						fetch("/api/")
							.then((res) => res.json() as Promise<{ name: string }>)
							.then((data) => setName(data.name));
					}}
					aria-label="get name"
				>
					Name from API is: {name}
				</button>
				<p>
					Edit <code>worker/index.ts</code> to change the name
				</p>
			</div>
			<p className="read-the-docs">Click on the logos to learn more</p>
		</>
	);
}

export default App;
