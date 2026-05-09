export class Book {
    constructor(private _name : string , private _isAvailableForSale : boolean){}

    public set isAvailableForSale(availableForSale : boolean) {
        this._isAvailableForSale = availableForSale;
    }

    public get isAvailableForSale() {
        return this._isAvailableForSale
    }
}