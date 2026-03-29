import Decimal from "decimal.js";

/**
 * Importamos los tipos generados automáticamente a partir del contrato OpenAPI.
 * En cuanto corras: `npm run generate:types`, el archivo existirá en la ruta esperada.
 */
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import type { components } from "../../types/api";

type ApiDebt = components["schemas"]["Debt"];

/**
 * Entidad de Dominio: Deuda (Debt)
 * 
 * Basada estrictamente en el esquema de OpenAPI, pero adaptada
 * para encapsular la lógica de negocio y precisión decimal.
 */
export class Debt {
  public id: string;
  public name: string;
  private _currentBalance: Decimal;
  private _effectiveAnnualRate: Decimal;
  public cutoffDate: Date;

  constructor(data: ApiDebt) {
    this.id = data.id;
    this.name = data.name;
    // Utilizamos `decimal.js` para inicializar en máxima precisión desde los strings de la API
    this._currentBalance = new Decimal(data.currentBalance);
    this._effectiveAnnualRate = new Decimal(data.effectiveAnnualRate);
    this.cutoffDate = new Date(data.cutoffDate);
  }

  /**
   * Obtiene el balance con precisión inmutable.
   */
  get balance(): Decimal {
    return this._currentBalance;
  }

  /**
   * Obtiene la Tasa Efectiva Anual (EA) pura.
   */
  get eaRate(): Decimal {
    return this._effectiveAnnualRate;
  }

  /**
   * Reglas de Negocio Financiero: 
   * Convertir TEA (Tasa Efectiva Anual) a TEM (Tasa Efectiva Mensual).
   * Fórmula: TEM = (1 + TEA)^(1/12) - 1
   */
  getTemRate(): Decimal {
    const uno = new Decimal(1);
    const exponente = new Decimal(1).dividedBy(12);
    return uno.plus(this._effectiveAnnualRate).pow(exponente).minus(uno);
  }

  /**
   * Adapta la entidad de vuelta al contrato de red si se necesita exportar.
   */
  public toDTO(): ApiDebt {
    return {
      id: this.id,
      name: this.name,
      currentBalance: this._currentBalance.toString(),
      effectiveAnnualRate: this._effectiveAnnualRate.toString(),
      cutoffDate: this.cutoffDate.toISOString().split("T")[0],
    };
  }
}
