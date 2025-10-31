// consumer.js
const amqp = require('amqplib');

async function receiveMessage() {
  try {
    // RabbitMQ 서버에 연결
    const connection = await amqp.connect('amqp://localhost');
    const channel = await connection.createChannel();
    
    // 큐 선언
    const queue = 'hello';
    await channel.assertQueue(queue, {
      durable: false
    });
    
    console.log(`Waiting for messages in ${queue}. To exit press CTRL+C`);
    
    // 메시지 수신
    channel.consume(queue, (msg) => {
      if (msg !== null) {
        console.log(`Received: ${msg.content.toString()}`);
        channel.ack(msg);
      }
    });
  } catch (error) {
    console.error(error);
  }
}

