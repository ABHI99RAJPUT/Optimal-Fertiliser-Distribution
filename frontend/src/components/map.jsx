import { useEffect, useRef } from "react";

function Map({ route }) {
    const canvasRef = useRef(null);

    useEffect(() => {
        if (!route || route.length === 0) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Extract all coords
        const xs = route.map(p => p[0]);
        const ys = route.map(p => p[1]);

        const minX = Math.min(...xs);
        const maxX = Math.max(...xs);
        const minY = Math.min(...ys);
        const maxY = Math.max(...ys);

        // Add padding
        const padding = 50;

        const scaleX = (canvas.width - 2 * padding) / (maxX - minX || 1);
        const scaleY = (canvas.height - 2 * padding) / (maxY - minY || 1);

        const scale = Math.min(scaleX, scaleY);

        // Convert (x,y) → canvas coords
        const toCanvas = ([x, y]) => {
            return [
                padding + (x - minX) * scale,
                canvas.height - (padding + (y - minY) * scale), // invert Y
            ];
        };

        // ✅ Draw axes (Cartesian plane)
        ctx.strokeStyle = "#555";
        ctx.lineWidth = 1;

        // X-axis
        const origin = toCanvas([0, 0]);
        ctx.beginPath();
        ctx.moveTo(0, origin[1]);
        ctx.lineTo(canvas.width, origin[1]);
        ctx.stroke();

        // Y-axis
        ctx.beginPath();
        ctx.moveTo(origin[0], 0);
        ctx.lineTo(origin[0], canvas.height);
        ctx.stroke();

        // ✅ Draw path (vehicle movement)
        ctx.beginPath();
        ctx.strokeStyle = "#4caf50";
        ctx.lineWidth = 2;

        const start = toCanvas(route[0]);
        ctx.moveTo(start[0], start[1]);

        for (let i = 1; i < route.length; i++) {
            const [x, y] = toCanvas(route[i]);
            ctx.lineTo(x, y);
        }
        ctx.stroke();

        // ✅ Draw nodes with correct labels
        route.forEach((point, i) => {
            const [x, y] = toCanvas(point);

            ctx.beginPath();
            ctx.arc(x, y, i === 0 ? 7 : 5, 0, 2 * Math.PI);
            ctx.fillStyle = i === 0 ? "red" : "#fff";
            ctx.fill();

            // Label
            ctx.fillStyle = "#00e676";
            ctx.font = "12px sans-serif";

            const label = i === 0 ? "D" : `${i}`;
            ctx.fillText(label, x + 6, y - 6);
        });

    }, [route]);

    return (
        <canvas
            ref={canvasRef}
            width={700}
            height={400}
            style={{
                width: "100%",
                background: "#111",
                borderRadius: "12px",
                marginTop: "20px",
            }}
        />
    );
}

export default Map;