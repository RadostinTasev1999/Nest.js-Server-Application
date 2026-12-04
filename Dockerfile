# ! Instructions for Docker to assemble or build and image.
# Specifies the base image for the Docker container
FROM node:24

# Set the working directory inside the container
WORKDIR /src

# Copy package.json and package-lock.json to the working directory
COPY package*.json ./

# Install the application dependencies
RUN npm install

# Copy the rest of the application files
COPY . .

# Build the NestJS application
RUN npm run build

# Expose the application port
EXPOSE 3000

# Command to run the application
CMD [ "npm", "run", "start:dev" ]