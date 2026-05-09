import { Book } from "../../domain/entities/Book";
import { IStockManagerInterface } from "../../domain/entities/IStockManager";
import { UseCase } from "./IUseCase";


/**
 * Implémentation du cas d'usage : Un libraire  ou un comptable indique qu'un livre est disponible à la vente
 * Un libraire ou un comptable sont responsable de la gestion du stock
 * 
 * Pourquoi cela respecte le SRP : 
 * 
 * - car cette classe est responsable envers un et un seul type d'acteur les Gestionnaires de Stock
 */

export class MarkBookAvailableForSale implements UseCase {

    constructor (private book : Book,  private  stockManager : IStockManagerInterface) {}

    execute(): void {
        this.stockManager.markBookAvailableForSale(this.book)
    }
}