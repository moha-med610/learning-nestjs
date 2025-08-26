import { Module } from '@nestjs/common';

import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MongooseModule } from '@nestjs/mongoose';
import { CacheModule } from '@nestjs/cache-manager';

import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { MailerModule } from '@nestjs-modules/mailer';
import { ClientModule } from './client/client.module';
import { ProjectModule } from './project/project.module';
import { VendorsModule } from './vendors/vendors.module';
import { ThrottlerModule } from '@nestjs/throttler';

@Module({
  imports: [
    // rate liming
    // ThrottlerModule.forRoot({
    //   throttlers: [
    //     {
    //       ttl: 1 * 60 * 1000,
    //       limit: 1,
    //     },
    //   ]
    // }),

    // ConfigModule
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    // JWT 
    JwtModule.registerAsync({
      global: true,
      useFactory: () => {
        return {
          secret: process.env.JWT_SECRET,
          signOptions: { expiresIn: process.env.JWT_EXPIRES_IN },
        }
      }
    }),

    // Cache 
    CacheModule.register({
      isGlobal: true,
    }),

    // TypeORM using (MYSQL)
    TypeOrmModule.forRootAsync({
      useFactory: () => {
        return {
          type: 'mysql',
          host: process.env.DB_HOST,
          port: Number(process.env.DB_PORT),
          username: process.env.DB_USERNAME,
          password: process.env.DB_PASSWORD,
          database: process.env.DB_DATABASE,
          synchronize: true, // set to false in production
          autoLoadEntities: true,
        }
      }
    }),

    // Mongoose (Mongo DB)
    // MongooseModule.forRootAsync({
    //   useFactory: () => {
    //     return {
    //       uri: process.env.MONGODB_URI,
    //     }
    //   }
    // }),

    // configure mail module
    MailerModule.forRootAsync({
      useFactory: () => {
        return {
          transport: {
            host: process.env.MAIL_HOST,
            auth: {
              user: process.env.MAIL_USER,
              pass: process.env.MAIL_PASS,
            },
          },
        }
      }
    }),

    UsersModule,
    AuthModule,
    ClientModule,
    ProjectModule,
    VendorsModule,

  ],
})
export class AppModule {}
