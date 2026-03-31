import Map from "./Map";

const Result = ({ data }) => {
    return (
        <div>
            <h2 style={{ color: "#4caf50", marginTop: 0 }}>
                🚀 Solution Found
            </h2>

            <div style={{ fontSize: "1.3rem", marginBottom: "20px" }}>
                Total Distance:{" "}
                <span style={{ color: "#ffeb3b", fontWeight: "bold" }}>
                    {data.total_distance} units
                </span>
            </div>

            <div style={{ marginBottom: "15px", color: "#bbb" }}>
                Optimal Path:
            </div>

            <div
                style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "10px",
                    alignItems: "center",
                    marginBottom: "25px",
                }}
            >
                {data.path.map((node, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center" }}>
                        <div
                            style={{
                                padding: "10px 16px",
                                background:
                                    node === 0
                                        ? "linear-gradient(135deg, #4caf50, #00e676)"
                                        : "#2a2a2a",
                                color: node === 0 ? "#000" : "#fff",
                                borderRadius: "8px",
                                fontWeight: "bold",
                                border: "1px solid rgba(76,175,80,0.5)",
                            }}
                        >
                            {node === 0 ? "DEPOT" : `FARM ${node}`}
                        </div>

                        {i < data.path.length - 1 && (
                            <span style={{ color: "#4caf50", margin: "0 6px" }}>
                                ➜
                            </span>
                        )}
                    </div>
                ))}
            </div>

            {/* Map */}
            <Map route={data.route} />
        </div>
    );
};

export default Result;