export class Candidat {
  constructor(
    public id?: number,
    public nom?: string,
    public prenom?: string,
    public email?: string,
    public mdp?: string,
    public tlf?: string,
    public address?: string
  ) {}
}