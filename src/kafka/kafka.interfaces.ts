export interface IKafkaService {
  sendToKafka(topic: string, message: any): Promise<any>;
}
