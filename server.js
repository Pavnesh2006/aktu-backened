const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Enable Cross-Origin Resource Sharing so your index.html can talk to it safely
app.use(cors());
app.use(express.json());

// Your Custom Backend API Endpoint
app.post('/api/my-result-route', async (req, res) => {
    const { rollNo } = req.body;

    if (!rollNo) {
        return res.status(400).json({ error: "Missing rollNo parameter configuration." });
    }

    console.log(`[Server] Processing lookup parameters for Roll Number: ${rollNo}`);

    try {
        // Your backend server attempts to call the bypass link behind the scenes safely
        const externalResponse = await fetch('https://akturesultdesk.vercel.app/api/fetch-result', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ rollNo: rollNo })
        });

        if (!externalResponse.ok) {
            throw new Error("Target third-party verification server dropped response pipeline.");
        }

        const data = await externalResponse.json();
        
        // Send data directly back to your custom frontend web page layout
        res.json(data);

    } catch (error) {
        console.error("[Backend Error]:", error.message);
        
        // Send a custom structural fallback response back to the front end gracefully
        res.status(500).json({ 
            status: "offline", 
            message: "The bypass engine is currently down." 
        });
    }
});

app.listen(PORT, () => {
    console.log(`===================================================`);
    console.log(`🚀 AKTU Hybrid Backend Active: http://localhost:${PORT}`);
    console.log(`===================================================`);
});