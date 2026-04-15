class Personaje {
    // Modificadores de acceso en TypeScript

    private nombre: string;
    public nivel: number;
    protected poder: number;

    constructor(nombre: string, nivel: number, poder: number){
        this.nombre = nombre;
        this.nivel = nivel;
        this.poder = poder;
    }

    // Método para presentarse
    public presentarse(): string {
        return `Hola, soy ${this.nombre}, tengo un nivel de ${this.nivel}`;
    }
    
}

 
class Guerrero extends Personaje{
        public atacar(): string {
            return `Ataca con un poder de ${this.poder}`
        }
    }

const bulma = new Guerrero("Juli", 999, 9800);

console.log(bulma.presentarse());
console.log(bulma.atacar());