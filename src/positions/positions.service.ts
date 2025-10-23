import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { RowDataPacket } from 'mysql2';

@Injectable()
export class PositionsService {
  constructor(private readonly db: DatabaseService) {}

  // Retrieve all positions from database
  async findAll() {
    const [rows] = await this.db.getPool().query<RowDataPacket[]>('SELECT * FROM positions');
    return rows;
  }

  // Retrieve a single position by position_id
  async findOne(position_id: number) {
    const [rows] = await this.db.getPool().query<RowDataPacket[]>(
      'SELECT * FROM positions WHERE position_id = ?',
      [position_id],
    );
    return rows[0];
  }

  // Create a new position
  // 'id' (user foreign key) is hardcoded as 1 to prevent client control over this field
  async create(data: any) {
    const { position_code, position_name } = data;
    const userId = 1; // <-- Hardcoded user id (you can change to dynamic later)

    // Insert new position into positions table
    const [result]: any = await this.db.getPool().query(
      'INSERT INTO positions (position_code, position_name, id) VALUES (?, ?, ?)',
      [position_code, position_name, userId],
    );

    // Return newly created position data including auto-generated position_id
    return {
      position_id: result.insertId,
      position_code,
      position_name,
      id: userId,
    };
  }

  // Update an existing position by position_id
  // Returns a message confirming success instead of returning updated object
  async update(position_id: number, data: any) {
    const { position_code, position_name } = data;

    await this.db.getPool().query(
      'UPDATE positions SET position_code = ?, position_name = ?, updated_at = CURRENT_TIMESTAMP WHERE position_id = ?',
      [position_code, position_name, position_id],
    );

    return { message: 'Position Updated Successfully' }; // <-- Message for client confirmation
  }

  // Delete position by position_id
  // Returns a message confirming successful deletion
  async remove(position_id: number) {
    await this.db.getPool().query('DELETE FROM positions WHERE position_id = ?', [position_id]);
    return { Message: 'Position Deleted Successfully' }; // <-- Note capital "Message" per requirement
  }
}
