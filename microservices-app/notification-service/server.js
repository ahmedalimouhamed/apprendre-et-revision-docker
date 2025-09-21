const amqp = require('amqplib');

async function startNotificationService(){
    try{
        const connection = await amqp.connect("amqp://rabbitmq");
        const channel = await connection.createChannel();
        await channel.assertQueue('orders');
        console.log('Notification service waiting for messages...');

        channel.consume('orders', (message) => {
            const order = JSON.parse(message.content.toString());
            console.log('Received order : ', order);

            console.log(`Notification: Order ${order.id} created for ${order.customerName}`);
            channel.ack(message);
        })
    }catch(error){
        console.error('Error : ', error);
        setTimeout(startNotificationService, 5000)
    }
}

startNotificationService();