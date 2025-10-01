FROM node:18-alpine

# Criar diretório de trabalho
WORKDIR /app

# Copiar package.json e instalar dependências
COPY package.json ./
RUN npm install --production

# Copiar código
COPY . .

# Expor porta
EXPOSE 3000

# Iniciar app
CMD ["npm", "start"]
