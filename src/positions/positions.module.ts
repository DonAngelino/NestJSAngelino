import { Module } from '@nestjs/common';
import { PositionsController } from './positions.controller';
import { PositionsService } from './positions.service';
import { DatabaseModule } from '../database/database.module';

// PositionsModule imports DatabaseModule to use the DatabaseService
@Module({
  imports: [DatabaseModule],
  controllers: [PositionsController],
  providers: [PositionsService],
})
export class PositionsModule {}
