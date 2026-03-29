import { v4 as uuidv4 } from "uuid";
import { Debt } from "../../domain/models/debt/Debt";
import { DebtRepository } from "../../domain/repositories/DebtRepository";

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import type { components } from "../../domain/types/api";

/**
 * Data Transfer Object (DTO) proveniente del OpenSpec.
 * Omitimos 'id' porque lo crearemos en esta capa de orquestación.
 */
type CreateDebtDTO = Omit<components["schemas"]["Debt"], "id">;

/**
 * Caso de Uso: Registrar una nueva deuda en el Optimizador.
 */
export class CreateDebtUseCase {
  constructor(private readonly debtRepository: DebtRepository) {}

  public async execute(dto: CreateDebtDTO): Promise<Debt> {
    // 1. Validaciones y orquestación
    if (!dto.name || dto.name.trim() === "") {
      throw new Error("El nombre de la deuda es obligatorio.");
    }
    // (Opcional) Más reglas de negocio se pueden inyectar acá o en la instanciación de la Deuda

    const newId = uuidv4();

    // 2. Transición y Transformación a la Entidad de Dominio Creada
    const rawData: components["schemas"]["Debt"] = {
      id: newId,
      name: dto.name,
      currentBalance: dto.currentBalance,
      effectiveAnnualRate: dto.effectiveAnnualRate,
      cutoffDate: dto.cutoffDate,
    };

    const newDebt = new Debt(rawData);

    // 3. Persistencia mediante Puerto (Repository Interface)
    await this.debtRepository.save(newDebt);

    // 4. Retornar Resultado
    return newDebt;
  }
}
