import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ZipsModule } from './zips/zips.module.js';
import { TransportquoteModule } from './transportquote/transportquote.module.js';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres', // -> specify the database management system used
      host: process.env.POSTGRES_HOST ?? 'localhost',
      port: 5432,
      username: 'admin',
      password: 'tasev1904',
      database: 'postgresdb', // -> provide connection details for the PostgreSQL server
      entities: [], // -> use to specify the entities that the application uses (data models in the application and can be used to query the database)
      synchronize: true, // -> TypeORM will automatically generate database tables based on the entities
      logging:true,
      autoLoadEntities: true // -> we dynamically load entities
    }),
    ZipsModule,
    TransportquoteModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

/*
  -> main module
*/