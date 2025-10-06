import { Kafka, type Producer } from "kafkajs";
import { envs } from "../config/envs.js";

let producer: Producer;

export const kafka = new Kafka({
  clientId: envs.KAFKA_CLIENT_ID,
  brokers: [envs.KAFKA_BROKER_URL],
});

export async function getProducer(): Promise<Producer> {
  if (!producer) {
    producer = kafka.producer();
    await producer.connect();
    console.log("✅ Kafka producer connected");
  }
  return producer;
}
