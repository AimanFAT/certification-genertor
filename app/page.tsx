"use client";

import { useState, useRef } from "react";

export default function Page() {
  const [name, setName] = useState("");
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const generateCertificate = () => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Canvas Size
    canvas.width = 800;
    canvas.height = 600;

    // Background
    ctx.fillStyle = "#fdf6e3";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Border
    ctx.strokeStyle = "#000";
    ctx.lineWidth = 8;
    ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);

    // Heading
    ctx.font = "bold 40px Arial";
    ctx.fillStyle = "#333";
    ctx.textAlign = "center";
    ctx.fillText("Certificate of Completion", canvas.width / 2, 120);

    // Name
    ctx.font = "bold 50px serif";
    ctx.fillStyle = "#111";
    ctx.fillText(name || "Your Name", canvas.width / 2, 300);

    // Subtext
    ctx.font = "20px Arial";
    ctx.fillStyle = "#444";
    ctx.fillText("has successfully completed the course.", canvas.width / 2, 360);

    // Date
    ctx.font = "16px Arial";
    ctx.fillText(`Date: ${new Date().toLocaleDateString()}`, canvas.width / 2, 420);
  };

  const downloadCertificate = () => {
    if (!canvasRef.current) return;
    const link = document.createElement("a");
    link.download = "certificate.png";
    link.href = canvasRef.current.toDataURL();
    link.click();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6">
      <h1 className="text-3xl font-bold mb-4">Certificate Generator</h1>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border px-3 py-2 rounded mb-4 w-64 text-center"
      />

      <button
        onClick={generateCertificate}
        className="bg-blue-600 text-white px-4 py-2 rounded mb-2"
      >
        Generate Certificate
      </button>

      <button
        onClick={downloadCertificate}
        className="bg-green-600 text-white px-4 py-2 rounded mb-6"
      >
        Download
      </button>

      <canvas ref={canvasRef} className="border shadow" />
    </div>
  );
}
