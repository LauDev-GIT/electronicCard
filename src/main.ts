import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle('Electronic Card API')
    .setDescription('The electronic card API description')
    .setVersion('1.0')
    .build();
  const document = SwaggerModule.createDocument(app, config); // Suppression de la fonction factory
  SwaggerModule.setup('api', app, document); // Passage direct du document

  await app.listen(3000);
}
bootstrap();
