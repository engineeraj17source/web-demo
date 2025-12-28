# Use official Node.js image
FROM node:18-alpine

# Set working directory
WORKDIR /usr/src/app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install --production

# Copy all app files
COPY . .

# Expose Cloud Run port
EXPOSE 8080

# Start app
CMD [\"node\", \"server.js\"]
