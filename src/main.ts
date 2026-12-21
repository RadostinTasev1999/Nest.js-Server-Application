import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { NestExpressApplication } from '@nestjs/platform-express';
import { SeedService } from './seed/seed/seed.service.js';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  const seedService = app.get(SeedService)
  await seedService.seedAdminTable();
  await seedService.seedZipsTable()
  
  // Enable CORS to allow requests from our Next.js frontend
  app.enableCors({
    origin: 'http://localhost:4000', // -> URL of the front-end
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true
  })
  await app.listen(process.env.PORT ?? 3030);
}
await bootstrap();

/*
  -> Main.ts - the entry point of your application, similar to how the main function is the entry point in many programming languages
  -> It is the first file that gets executed when you start your NestJS application.
  -> The main.ts file is responsible for initializing and bootstrapping of your NestJS application, setting up various configuration
     and starting the application.

     
*/
