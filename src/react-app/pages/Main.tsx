// src/App.tsx

import { useCallback, useEffect, useState } from "react";

import "../App.css";

function App() {
    // const [count, setCount] = useState(0);
    const [name, setName] = useState("unknown");
    const [ip, setIp] = useState("unknown");
    const [updateTime, setUpdateTime] = useState(0);

    const updateIp = useCallback(async () => {
        try {
            const res = await fetch("/api/getIp");
            if (!res.ok) throw new Error(`getIp failed: ${res.status}`);
            const data = (await res.json()) as { ip: string; updateTime: number };
            setIp(data.ip);
            setUpdateTime(data.updateTime);
        } catch (error) {
            console.error(error);
        }
    }, []);

    const fmt=(d : number) =>
   d?new Date(d).toLocaleString('sv-SE').replace('T', ' '):'';

    // 初始化获取IP
    useEffect(() => {
        updateIp();
    }, [updateIp]);

    return (
        <>

            <div className="card">
                <button
                    onClick={() => {
                        fetch("/api/collect")
                            .then((res) => res.json() as Promise<{ status: string}> )
                            .then((data) => {
                                console.log( " /api/collect	:" +data.status);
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
                    current IP is {ip}	, updated at { fmt( updateTime)}
                </p>
            </div>
    
    
            <div className="card">
                <button
                    onClick={() => {
                        fetch("/api/test" )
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

            
            <div className="card">
                <button
                    onClick={() => {
                        fetch("/api/test" )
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
         
        </>
    );
}

export default App;
