import type { IKafkaService } from "./kafka.interfaces.ts";
import { getProducer } from "./kafka.js";

export class KafkaService implements IKafkaService {
  constructor() {}

  async sendToKafka(topic: string, message: any): Promise<void> {
    const producer = await getProducer();
    await producer.send({
      topic,
      messages: [
        {
          key: message.user_id ?? null,
          value: JSON.stringify(message),
        },
      ],
    });
    console.log(`📨 Sent event to ${topic}`, message);
  }
}
