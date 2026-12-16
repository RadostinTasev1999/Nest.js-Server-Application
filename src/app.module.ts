import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ZipsModule } from './zips/zips.module.js';
import { TransportquoteModule } from './transportquote/transportquote.module.js';
import { TransportorderModule } from './transportorder/transportorder.module.js';
import { AuthModule } from './auth/auth.module.js';
import { AdminsModule } from './admins/admins.module.js';
import { SeedModule } from './seed/seed.module.js';
import { AuthenticationModule } from '@nestjs/authentication';
import { SeedService } from './seed/seed/seed.service.js';
import { ConfigModule } from '@nestjs/config';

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
      username: 'admin',
      password: 'tasev1904',
      database: 'postgresdb', // -> provide connection details for the PostgreSQL server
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
    // AuthenticationModule.forRoot({})
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

/*
  -> main module
*/