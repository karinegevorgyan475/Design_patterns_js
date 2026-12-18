class SchoolBell{
    private constructor() {
        console.log("The school bell is created!!!");
    };

    private static instance : null | SchoolBell = null ;
    
    public static getInstance():SchoolBell{
        if (SchoolBell.instance === null ){
            SchoolBell.instance = new SchoolBell();
        }
        return SchoolBell.instance;
    }

    public ring():void{
        console.log("The school bell is ringing!!!");
    }
}

const classA = SchoolBell.getInstance();
classA.ring();
const classB = SchoolBell.getInstance();
classA.ring();
console.log(classA === classB); //true 
