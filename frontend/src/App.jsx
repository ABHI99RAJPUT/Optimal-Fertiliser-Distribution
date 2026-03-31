import { useState } from "react";
import InputForm from "./components/InputForm";
import Result from "./components/Result";

function App() {
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    return (
        <div
            style={{
                minHeight: "100vh",
                width: "100%",
                background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
                color: "#ffffff",
                padding: "40px 20px",
                fontFamily: "sans-serif",
                boxSizing: "border-box",
            }}
        >
            <div
                style={{
                    width: "100%",
                    maxWidth: "1200px",
                    margin: "0 auto",
                }}
            >
                {/* Header */}
                <header style={{ textAlign: "center", marginBottom: "50px" }}>
                    <h1
                        style={{
                            fontSize: "2.8rem",
                            fontWeight: "bold",
                            background: "linear-gradient(90deg, #4caf50, #00e676)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                        }}
                    >
                        🌿 ACO Fertilizer Optimizer
                    </h1>
                    <p style={{ color: "#ddd", marginTop: "10px" }}>
                        Smart Distribution using Ant Colony Optimization
                    </p>
                </header>

                {/* Input Section */}
                <div
                    style={{
                        backdropFilter: "blur(12px)",
                        background: "rgba(255, 255, 255, 0.05)",
                        border: "1px solid rgba(255,255,255,0.1)",
                        borderRadius: "16px",
                        padding: "30px",
                        boxShadow: "0 8px 30px rgba(0,0,0,0.3)",
                        marginBottom: "30px",
                    }}
                >
                    <InputForm
                        onCalculate={(data) => {
                            setResult(data);
                            setLoading(false);
                        }}
                        setLoading={setLoading}
                    />
                </div>

                {/* Visualization Section */}
                {(loading || result) && (
                    <div
                        style={{
                            backdropFilter: "blur(12px)",
                            background: "rgba(255, 255, 255, 0.05)",
                            border: "1px solid rgba(76,175,80,0.3)",
                            borderRadius: "16px",
                            padding: "30px",
                            boxShadow: "0 8px 30px rgba(0,0,0,0.3)",
                        }}
                    >
                        {loading && (
                            <h2 style={{ textAlign: "center", color: "#4caf50" }}>
                                🐜 Ants are optimizing...
                            </h2>
                        )}

                        {!loading && result && <Result data={result} />}
                    </div>
                )}
            </div>
        </div>
    );
}

export default App;