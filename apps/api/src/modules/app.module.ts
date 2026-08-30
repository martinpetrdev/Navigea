import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from '../controllers/app.controller.js';
import { AppService } from '../services/app.service.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    ObserveModule.forRoot({
      appKey: process.env.API_OBSERVE_APP_KEY!,
      appSecret: process.env.API_OBSERVE_APP_SECRET!,
      serviceId: 'api-devel',
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
