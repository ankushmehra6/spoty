import whatsappService from "../services/whatsappService.js";


const webhookController = async (req, res) => {
    try {
        const { Body, From, MediaUrl0, MediaContentType0, NumMedia } = req.body;

        console.log('Incoming message:', {
            body: Body,
            from: From,
            hasMedia: NumMedia > 0,
            mediaType: MediaContentType0,
            MediaUrl0:MediaUrl0
        });

        const isAudio = NumMedia > 0 && 
        MediaContentType0 && 
        MediaContentType0.startsWith('audio/');


        let mediaUrl = null;
        if (isAudio) {
            mediaUrl = MediaUrl0;
        }
        
        // Handle the incoming message`
        const result = await whatsappService.handleIncomingMessage(
            Body, 
            From, 
            mediaUrl
        );
        
        if (result.success) {
            console.log('Response sent successfully');
        } else {
            console.error('Failed to send response:', result.error);
        }

        return res.status(200).json({
            success: true,
            message: 'Response sent successfully'
        })
    } catch (error) {
        console.error('Webhook error:', error);
        res.status(500).send('Internal Server Error');
    }
};

export default webhookController;