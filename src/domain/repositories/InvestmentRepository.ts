import { Investment } from "../models/investment/Investment";

export interface InvestmentRepository {
  /**
   * Guarda o actualiza una inversión (Upsert).
   */
  save(investment: Investment): Promise<void>;

  /**
   * Encuentra una inversión por su ID.
   */
  findById(id: string): Promise<Investment | null>;

  /**
   * Encuentra todas las inversiones activas.
   */
  findAll(): Promise<Investment[]>;
}
