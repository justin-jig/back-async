// producer.js
const amqp = require('amqplib');

export  async function sendMessage() {
  try {
    // RabbitMQ 서버에 연결
    const connection = await amqp.connect('amqp://localhost');
    const channel = await connection.createChannel();
    
    // 큐 선언
    const queue = 'hello';
    await channel.assertQueue(queue, {
      durable: false
    });
    
    // 메시지 발행
    const message = 'Hello, RabbitMQ!';
    channel.sendToQueue(queue, Buffer.from(message));
    
    console.log(`Sent: ${message}`);
    
    // 연결 종료
    setTimeout(() => {
      connection.close();
    }, 500);
  } catch (error) {
    console.error(error);
  }
}
