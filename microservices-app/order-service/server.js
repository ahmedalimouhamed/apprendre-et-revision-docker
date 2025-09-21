const express = require("express");
amqp = require("amqplib");
const app = express();
const port = 3001;

app.use(express.json());

let channel;

async function connectRabbitMQ(){
    try{
        const connection = await amqp.connect('amqp://rabbitmq');
        channel = await connection.createChannel();
        await channel.assertQueue('orders');
        console.log("Connected to RabbitMQ");
    }catch(error){
        console.error("RabbitMQ connection error : ", error);
        setTimeout(connectRabbitMQ, 5000);
    }
}

app.post('/orders', async(req, res) => {
    const order = {
        id: Date.now(),
        ...req.body,
        status: 'created'
    };

    channel.sendToQueue('orders', Buffer.from(JSON.stringify(order)));

    res.status(201).json(order);
});

app.listen(port, () => {
    console.log(`Order service running on port ${port}`)
    connectRabbitMQ();
})