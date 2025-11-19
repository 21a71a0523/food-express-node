# Use an official Node.js runtime as the base image
FROM node:18-alpine

# Set the working directory inside the container
WORKDIR /app

# Copy package.json and install dependencies
COPY package.json ./
RUN npm install

# Copy the rest of your app code
COPY . .

# Expose the port your app runs on (change if different, e.g., 3000)
EXPOSE 3000

# Command to run your app
CMD ["node", "server.js"]