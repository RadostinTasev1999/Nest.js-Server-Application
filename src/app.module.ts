import { AuthenticationModule } from '@nestjs/authentication';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminsModule } from './admins/admins.module.js';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthModule } from './auth/auth.module.js';
import { SeedModule } from './seed/seed.module.js';
import { TransportorderModule } from './transportorder/transportorder.module.js';
import { TransportquoteModule } from './transportquote/transportquote.module.js';
import { ZipsModule } from './zips/zips.module.js';
import { TrackingModule } from './tracking/tracking.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env'
    }),
    TypeOrmModule.forRoot({
      type: 'postgres', // -> specify the database management system used
      host: process.env.LOCAL_HOST,
      port: 5432,
      username: process.env.POSTGRES_USER,
      password: process.env.POSTGRES_PASSWORD,
      database: process.env.POSTGRES_DB, // -> provide connection details for the PostgreSQL server
      entities: [], // -> use to specify the entities that the application uses (data models in the application and can be used to query the database)
      synchronize: true, // -> TypeORM will automatically generate database tables based on the entities
      logging:true,
      autoLoadEntities: true // -> we dynamically load entities
    }),
    ZipsModule,
    TransportquoteModule,
    TransportorderModule,
    AuthModule,
    AdminsModule,
    SeedModule,
    AuthenticationModule.forRoot({
      globalGuard: false
    }),
    TrackingModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

/*
  -> main module
*/