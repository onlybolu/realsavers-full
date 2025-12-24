import bcrypt from 'bcryptjs';
import Card from '../models/card.model.js';

const cardCreation = async (req, res) => {
    try{
        const { cardNumber, cardHolderName, expiryDate, cvv, userId } = req.body;

        if(!cardNumber || !cardHolderName || !expiryDate || !cvv || !userId){
            return res.status(400).json({ message: "All fields are required" });
        }

        const hasedCardNumber = await bcrypt.hash(cardNumber, 10);
        const hasedCvv = await bcrypt.hash(cvv, 10);
        const hassedCardHolderName = await bcrypt.hash(cardHolderName, 10);

        const card = Card;
        
        const newCard = await card.create({
            cardNumber: hasedCardNumber,
            cardHolderName: hassedCardHolderName,
            expiryDate,
            cvv: hasedCvv,
            userId,
        });

        return res.status(201).json({ message: "Card created successfully", data: newCard });

    }
    catch(err){
        console.log(err);
        return res.status(500).json({ message: "Internal server error" });
    }
}


const cardfetch = async (req, res) => {
    try{
        const { userId } = req.params;

        if(!userId){
            return res.status(400).json({ message: "User ID is required" });
        }

        const cards = await Card.find({ userId });
        const decryptedCards = [];

        for(const card of cards){
            const decryptedCardNumber = await bcrypt.compare(card.cardNumber, card.cardNumber);
            const decryptedCvv = await bcrypt.compare(card.cvv, card.cvv);
            const decryptedCardHolderName = await bcrypt.compare(card.cardHolderName, card.cardHolderName);

            decryptedCards.push({
                id: card._id,
                cardNumber: decryptedCardNumber,
                cardHolderName: decryptedCardHolderName,
                expiryDate: card.expiryDate,
                cvv: decryptedCvv,
            });
        }


        return res.status(200).json({ message: "Cards fetched successfully", data: decryptedCards });

    }
    catch(err){
        console.log(err);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export { cardCreation, cardfetch };