# Manual para levantar BDNR con Docker 🚀

## 1. Clonar el repositorio

```bash
git clone https://github.com/juanpeyrot/bdnr_api
```

Situarse en el siguiente directorio:

```bash
cd bdnr_api
```

## 2. API y Kafka

### 2.1 Levantar contenedores con Docker

Mac/Linux

```bash
docker compose up -d
```

Windows

```bash
docker-compose up -d
```

### 2.2 Consumir endpoints para crear eventos en Kafka

Una vez esten corriendo todos los contenedores, se puede acceder a los endpoints de la API.
Todos son *POST* y no requieren body:

**/events/subscriptions**

**/events/activities**

**/events/privacies**

Al invocarlos, la API produce eventos correspondientes en Kafka automáticamente.

Por defecto, el puerto en el que corre la API es **3000**, por ende, en caso de no modificar el puerto se debe hacer desde un cliente HTTP una peticion a ese puerto, por ejemplo:
_http://localhost:3000/events/subscriptions_

![postman](./img/postman.png)

### 2.3 Visualizar los tópicos creados

Situado en /dbnr_api

```bash
docker exec -it kafka kafka-topics --list --bootstrap-server localhost:9092
```

## 3. PySpark

### 3.1 Identificar la red del contenedor de Kafka

```bash
docker network ls | grep bdnr
```

### 3.2 Construir contenedor de Docker

```bash
docker build -t pyspark-kafka .
```

### 3.3 Levantar contenedor de Docker

```bash
docker run -it --rm \
  --network bdnr_api_default \
  -p 8888:8888 \
  -v $(pwd)/notebooks:/workspace \
  pyspark-kafka
```

(Verificar que "bdnr_api_default" corresponda al nombre de la red del contenedor de Kafka)

Luego, acceder a la notebook de PySpark en la dirección retornada (similar a la siguiente: )
![url](./img/pyspark.png)