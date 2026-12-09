import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { HeaderModule } from './header/header.module.js';
import { Header } from './header/entities/header.entity.js';
import { FooterEntity } from './footer/entities/footer.entity.js';
import { FooterModule } from './footer/footer.module.js';
import { LandingpageModule } from './landingpage/landingpage.module.js';
import { LandingpageEntity } from './landingpage/entities/landingpage.entity.js';
import { QuotedestinationModule } from './quotedestination/quotedestination.module.js';
import { QuotedestinationEntity } from './quotedestination/entities/quotedestination.entity.js';
/*
  -> TypeORM - Object-Relational Mapping (ORM) library for TypeScript and JavaScript
             - Lets you interact with databases using classes, decorators and objects
             - instead of writing raw SQL.
             - Runs across Node.js browsers, mobile frameworks like React Native...
             - Supports Active Record (models hold data and query methods)
             - Supports Data Mapper (models stay clean and separate from query logic via repositories)
             - Decorators & entities:
                  -> Maps classes and properties to tables and columns using decorators like
                     - @Entity(), @PRimaryGeneratedColumn(), @Column() plus relationship decorators
                  -> 
*/

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres', // -> specify the database management system used
      host: process.env.POSTGRES_HOST ?? 'localhost',
      port: 5432,
      username: 'admin',
      password: 'tasev1904',
      database: 'postgresdb', // -> provide connection details for the PostgreSQL server
      entities: [Header, FooterEntity, LandingpageEntity, QuotedestinationEntity], // -> use to specify the entities that the application uses (data models in the application and can be used to query the database)
      synchronize: true, // -> TypeORM will automatically generate database tables based on the entities
      logging:true,
      autoLoadEntities: true // -> we dynamically load entities
    }),
    HeaderModule,
    FooterModule,
    LandingpageModule,
    QuotedestinationModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

/*
  -> main module
*/