import whatsappService from "../services/whatsappService.js";

export const testWAmessage = async (req, res) => {
    try {
        // Send WhatsApp confirmation
        const tournamentDetails = {
            name: "Tournament Name",
            date: "2023-10-01",
            time: "10:00 AM",
            venue: "Stadium Name"
        };

        console.log("Sending WhatsApp message...");

        const whatsappResult = await whatsappService.sendRegistrationConfirmation(
            '+918178986672',
            "Ankush Mehra baddy",
            tournamentDetails
        );

        return res.status(201).json({
            success: true,
            message: 'Registration successful',
            whatsappDelivered: whatsappResult.success,
        });
    } catch (error) {
        console.error('Registration error:', error);
        return res.status(500).json({
            success: false,
            message: 'Registration failed',
            error: error.message
        });
    }
}