import Decimal from "decimal.js";

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import type { components } from "../../types/api";

type ApiInvestment = components["schemas"]["Investment"];

/**
 * Entidad de Dominio: Inversión (Investment)
 */
export class Investment {
  public id: string;
  public name: string;
  private _currentBalance: Decimal;
  private _effectiveAnnualRate: Decimal;
  public cutoffDate: Date;

  constructor(data: ApiInvestment) {
    this.id = data.id;
    this.name = data.name;
    this._currentBalance = new Decimal(data.currentBalance);
    this._effectiveAnnualRate = new Decimal(data.effectiveAnnualRate);
    this.cutoffDate = new Date(data.cutoffDate);
  }

  get balance(): Decimal {
    return this._currentBalance;
  }

  get eaRate(): Decimal {
    return this._effectiveAnnualRate;
  }

  /**
   * Retorna el rendimiento diario exacto sin pérdida de predicción, útil 
   * para proyecciones de inversión.
   */
  getDailyRate(): Decimal {
    const uno = new Decimal(1);
    const exponente = new Decimal(1).dividedBy(365);
    return uno.plus(this._effectiveAnnualRate).pow(exponente).minus(uno);
  }

  public toDTO(): ApiInvestment {
    return {
      id: this.id,
      name: this.name,
      currentBalance: this._currentBalance.toString(),
      effectiveAnnualRate: this._effectiveAnnualRate.toString(),
      cutoffDate: this.cutoffDate.toISOString().split("T")[0],
    };
  }
}
