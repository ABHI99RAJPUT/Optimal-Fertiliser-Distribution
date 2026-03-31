import { useState } from "react";

const InputForm = ({ onCalculate, setLoading }) => {
    const [capacity, setCapacity] = useState("");

    const [farms, setFarms] = useState([
        { x: 0, y: 0, demand: 0 }, // Depot
        { x: "", y: "", demand: "" }, // Farm 1
    ]);

    const addFarm = () => {
        setFarms([...farms, { x: "", y: "", demand: "" }]);
    };

    const updateFarm = (index, field, val) => {
        const newFarms = [...farms];
        newFarms[index][field] = val === "" ? "" : Number(val);
        setFarms(newFarms);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        // ✅ Extract depot
        const depot = farms[0];

        // ✅ Clean farms (REMOVE EMPTY + REMOVE DEPOT)
        const cleanFarms = farms
            .slice(1)
            .filter(f => f.x !== "" && f.y !== "" && f.demand !== "")
            .map(f => ({
                x: Number(f.x),
                y: Number(f.y),
                demand: Number(f.demand),
            }));

        console.log("Depot:", depot);
        console.log("Farms:", cleanFarms);

        const res = await fetch("http://localhost:5000/optimize", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                depot: {
                    x: Number(depot.x),
                    y: Number(depot.y),
                },
                farms: cleanFarms,
                capacity: Number(capacity) || 100,
            }),
        });

        const data = await res.json();
        onCalculate(data);
    };

    return (
        <form onSubmit={handleSubmit}>
            {/* Capacity */}
            <div style={{ marginBottom: "30px" }}>
                <h3 style={{ color: "#4caf50" }}>1. System Configuration</h3>

                <label style={{ marginBottom: "10px", display: "block" }}>
                    Vehicle Capacity:
                </label>

                <input
                    type="number"
                    value={capacity}
                    onChange={(e) => setCapacity(e.target.value)}
                    style={inputStyle}
                />
            </div>

            {/* Table Header */}
            <h3 style={{ color: "#4caf50" }}>2. Node Definitions</h3>

            <div style={gridHeader}>
                <div>Location</div>
                <div>X</div>
                <div>Y</div>
                <div>Demand</div>
            </div>

            {/* Farms */}
            {farms.map((farm, i) => (
                <div key={i} style={gridRow}>
                    <span
                        style={{
                            color: i === 0 ? "#4caf50" : "#fff",
                            fontWeight: "bold",
                        }}
                    >
                        {i === 0 ? "📍 Depot" : `Farm ${i}`}
                    </span>

                    <input
                        type="number"
                        value={farm.x}
                        onChange={(e) => updateFarm(i, "x", e.target.value)}
                        style={inputStyle}
                    />

                    <input
                        type="number"
                        value={farm.y}
                        onChange={(e) => updateFarm(i, "y", e.target.value)}
                        style={inputStyle}
                    />

                    <input
                        type="number"
                        value={farm.demand}
                        disabled={i === 0}
                        onChange={(e) => updateFarm(i, "demand", e.target.value)}
                        style={{
                            ...inputStyle,
                            backgroundColor: i === 0 ? "#444" : "#fff",
                        }}
                    />
                </div>
            ))}

            <button type="button" onClick={addFarm} style={btnSecondary}>
                + Add Farm
            </button>

            <button type="submit" style={btnPrimary}>
                RUN OPTIMIZATION
            </button>
        </form>
    );
};

const gridHeader = {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr 1fr",
    gap: "15px",
    marginBottom: "10px",
    color: "#888",
    fontWeight: "bold",
};

const gridRow = {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr 1fr",
    gap: "15px",
    marginBottom: "10px",
};

const inputStyle = {
    padding: "12px",
    borderRadius: "6px",
    border: "none",
    width: "100%",
    backgroundColor: "#fff",
    color: "#000",
};

const btnPrimary = {
    width: "100%",
    marginTop: "20px",
    padding: "15px",
    background: "#4caf50",
    color: "#000",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
};

const btnSecondary = {
    marginTop: "10px",
    padding: "8px 15px",
    background: "transparent",
    border: "1px solid #4caf50",
    color: "#4caf50",
    borderRadius: "6px",
    cursor: "pointer",
};

export default InputForm;