export default class Editora {
    private _nome;
    private _endereco;

    constructor({nome, endereco} : {nome:string, endereco:string}) {
        this._nome = nome;
        this._endereco = endereco
    }

    public get nome() {
        return this._nome
    }
    public get endereco() {
        return this._endereco
    }
}

