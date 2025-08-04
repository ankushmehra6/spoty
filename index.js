import cors from 'cors';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import registerationRoutes from './routes/registrationRoutes.js';

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = process.env.PORT || 8000;


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api', registerationRoutes);

// Serve audio files
app.get('/audio/:filename', (req, res) => {
    try {
        const filename = req.params.filename;
        const audioPath = path.join(__dirname, 'temp_audio', filename);
        
        // Check if file exists
        if (!fs.existsSync(audioPath)) {
            return res.status(404).json({ error: 'Audio file not found' });
        }
        
        // Set appropriate headers for audio
        res.setHeader('Content-Type', 'audio/wav');
        res.setHeader('Content-Disposition', `inline; filename="${filename}"`);
        
        // Send the file
        res.sendFile(audioPath);
    } catch (error) {
        console.error('Error serving audio file:', error);
        res.status(500).json({ error: 'Failed to serve audio file' });
    }
});

app.get('/', (req, res) => {
    res.send('Welcome to the Registration API');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});