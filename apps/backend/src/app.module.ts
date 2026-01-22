import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";

import configuration from "./configuration";
import { MaleLinePath } from "./entities/male-line-path.entity";
import { Person } from "./entities/person.entity";
import { PersonTag } from "./entities/person-tag.entity";
import { Post } from "./entities/post.entity";
import { Subscription } from "./entities/subscription.entity";
import { Tag } from "./entities/tag.entity";
import { Thread } from "./entities/thread.entity";
import { PersonsModule } from "./persons/persons.module";
import { ForumModule } from "./forum/forum.module";
import { BillingModule } from "./billing/billing.module";
import { AppController } from "./app.controller";
import { SnakeNamingStrategy } from "./common/snake-naming.strategy";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration]
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: "postgres",
        host: configService.get<string>("database.host"),
        port: configService.get<number>("database.port"),
        username: configService.get<string>("database.username"),
        password: configService.get<string>("database.password"),
        database: configService.get<string>("database.database"),
        entities: [Person, PersonTag, Tag, MaleLinePath, Thread, Post, Subscription],
        synchronize: false,
        logging: false,
        namingStrategy: new SnakeNamingStrategy()
      }),
      inject: [ConfigService]
    }),
    PersonsModule,
    ForumModule,
    BillingModule
  ],
  controllers: [AppController]
})
export class AppModule {}
