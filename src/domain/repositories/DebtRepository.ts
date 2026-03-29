import { Debt } from "../models/debt/Debt";

export interface DebtRepository {
  /**
   * Guarda o actualiza una deuda (Upsert).
   */
  save(debt: Debt): Promise<void>;

  /**
   * Encuentra una deuda por su ID.
   */
  findById(id: string): Promise<Debt | null>;

  /**
   * Encuentra todas las deudas activas en la cuenta/tenant.
   * (En un escenario real recibiría un userId o tenantId).
   */
  findAll(): Promise<Debt[]>;
}
