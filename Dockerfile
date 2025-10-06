# Node LTS
FROM node:20-alpine

# Directorio de trabajo
WORKDIR /app

COPY package*.json ./

# Instalamos dependencias
RUN npm install

# Copiamos el código fuente
COPY . .

# Compilamos TypeScript
RUN npm run build

# Exponemos puerto
EXPOSE 3000

# Comando por defecto
CMD ["node", "dist/main.js"]
