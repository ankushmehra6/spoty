import { generateTts } from "../genai/flows/GenerateTTS.js";
import { saveAudioFile } from "./saveAudio.js";

export async function generateAudioResponse(text) {
    try {
        console.log('generateAudioResponse : text', JSON.stringify(text));
        
        // Generate audio using TTS
        const result = await generateTts({ text: text });
        
        const publicUrl = saveAudioFile(result.audioDataUri);
        
        console.log('Audio saved and available at:', publicUrl);
        return publicUrl;
        
    } catch (error) {
        console.error('Error generating audio response:', error);
        return null;
    }
}
