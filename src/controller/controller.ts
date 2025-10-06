import type { Request, Response } from "express";
import axios from "axios";
import { envs } from "./../config/envs.js";
import type { IKafkaService } from "../kafka/kafka.interfaces.js";

export class AppController {
  private _kafkaService: IKafkaService;

  constructor(kafkaService: IKafkaService) {
    this._kafkaService = kafkaService;
  }

  public produceSubscriptions = async (req: Request, res: Response) => {
    try {
      const { data } = await axios.get(envs.SUBSCRIPTIONS_URL);

      for (const event of data) {
        await this._kafkaService.sendToKafka("subscriptions", event);
      }

      res
        .status(201)
        .json({ message: "Subscriptions enqueued", count: data.length });
    } catch (error) {
      console.error("❌ Error producing subscriptions", error);
      res.status(500).json({ error: "Failed to enqueue subscriptions" });
    }
  };

  public produceActivities = async (req: Request, res: Response) => {
    try {
      const { data } = await axios.get(envs.ACTIVITIES_URL);

      for (const event of data) {
        await this._kafkaService.sendToKafka("activities", event);
      }

      res
        .status(201)
        .json({ message: "Activities enqueued", count: data.length });
    } catch (error) {
      console.error("❌ Error producing activities", error);
      res.status(500).json({ error: "Failed to enqueue activities" });
    }
  };

  public producePrivacies = async (req: Request, res: Response) => {
    try {
      const { data } = await axios.get(envs.PRIVACIES_URL);

      for (const event of data) {
        await this._kafkaService.sendToKafka("privacies", event);
      }

      res
        .status(201)
        .json({ message: "Privacies enqueued", count: data.length });
    } catch (error) {
      console.error("❌ Error producing privacies", error);
      res.status(500).json({ error: "Failed to enqueue privacies" });
    }
  };
}
