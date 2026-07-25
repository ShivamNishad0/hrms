FROM node:20-alpine3.18 as builder

WORKDIR /app

# Copy only the package.json and package-lock.json to leverage caching
COPY package*.json ./

# Install production dependencies
RUN npm install

# Copy the remaining application code
COPY . .

# Build the application
RUN npm run build

# Expose the port the app runs on
EXPOSE 3000

# Command to run the application
CMD ["npm", "run", "start"]
