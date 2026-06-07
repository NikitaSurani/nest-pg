import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import admin from 'firebase-admin';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from './shared/modules/prisma/prisma.service';
import { ValidationPipe } from '@nestjs/common';
import { swaggerLoader } from './shared/modules/swagger';
// import helmet from 'helmet';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { cors: true });
  const configService = app.get(ConfigService);
  const port = configService.get<number>('PORT') ?? 3000;
  const prismaService = app.get(PrismaService);
  await prismaService.enableShutdownHooks(app);

  // app.use(helmet());
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  swaggerLoader(app);

  app.enableCors({
    origin: configService.get('*'),
    credentials: true,
  });

  // admin.initializeApp({
  //   credential: admin.credential.cert('./resource/serviceAccountKey.json'),
  // });

  await app.listen(port);
  // eslint-disable-next-line no-console
  console.log(`http://localhost:${port}/api/`);
}
bootstrap();
