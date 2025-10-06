import { Router } from "express";
import { AppController } from "../controller/controller.js";
import { KafkaService } from "../kafka/kafka.service.js";

export class AppRoutes {
  static routes(): Router {
    const router = Router();
    const kafkaService = new KafkaService();
    console.log(kafkaService);
    const appController = new AppController(kafkaService);

    router.post("/events/subscriptions", appController.produceSubscriptions);
    router.post("/events/activities", appController.produceActivities);
    router.post("/events/privacies", appController.producePrivacies);

    return router;
  }
}
