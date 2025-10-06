import "dotenv/config";
import env from "env-var";

export const envs = {
  SUBSCRIPTIONS_URL: env.get("SUBSCRIPTIONS_URL").required().asString(),
  ACTIVITIES_URL: env.get("ACTIVITIES_URL").required().asString(),
  PRIVACIES_URL: env.get("PRIVACIES_URL").required().asString(),

  KAFKA_CLIENT_ID: env.get("KAFKA_CLIENT_ID").required().asString(),
  KAFKA_BROKER_URL: env.get("KAFKA_BROKER_URL").required().asString(),

  PORT: env.get("PORT").required().asPortNumber(),
};
