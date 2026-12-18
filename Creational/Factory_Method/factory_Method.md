# Factory Method Design Pattern

Factory Method-ը Creational Design Pattern է, որն օգտագործվում է օբյեկտների ստեղծման գործընթացը կազմակերպելու համար՝ թույլ տալով ենթադասերին որոշել, թե կոնկրետ որ օբյեկտը պետք է ստեղծվի։

Այն հատկապես օգտակար է, երբ ծրագրում անհրաժեշտ է ստեղծել տարբեր տեսակի օբյեկտներ, որոնք ունեն ընդհանուր ինտերֆեյս, բայց դրանց ստեղծման գործընթացը ցանկանում ենք առանձնացնել հիմնական ծրագրային տրամաբանությունից։

Օրինակ՝ պատկերացնենք, որ ունենք կենդանիների համակարգ, որտեղ կարող ենք ստեղծել տարբեր կենդանիներ՝ շուն, կատու և գորտ։ Բոլոր կենդանիներն ունեն ընդհանուր `Animal` ինտերֆեյս, որը սահմանում է `sound()` մեթոդը։ Սակայն յուրաքանչյուր կենդանի այդ մեթոդն իրականացնում է յուրովի։

Factory Method-ի միջոցով կարող ենք ստեղծել առանձին Factory դասեր յուրաքանչյուր կենդանու համար։ Օրինակ՝ `DogFactory`-ը պատասխանատու կլինի `Dog` օբյեկտի ստեղծման համար, `CatFactory`-ը՝ `Cat` օբյեկտի, իսկ `FrogFactory`-ը՝ `Frog` օբյեկտի։

Այս մոտեցման դեպքում ունենք ընդհանուր `AnimalFactory` abstract class, որը սահմանում է `createAnimal()` մեթոդը, իսկ կոնկրետ Factory դասերը իրականացնում են այդ մեթոդը՝ ստեղծելով համապատասխան կենդանու օբյեկտը։

Factory Method-ի հիմնական գաղափարն այն է, որ օբյեկտների ստեղծման պատասխանատվությունը փոխանցվում է ենթադասերին՝ թույլ տալով հիմնական ծրագրային տրամաբանությանը աշխատել ընդհանուր ինտերֆեյսի միջոցով՝ առանց կոնկրետ դասերի մասին իմանալու։

## UML Class Diagram

```mermaid
classDiagram
    class Animal {
        <<interface>>
        +sound() void
    }

    class Dog {
        +sound() void
    }

    class Cat {
        +sound() void
    }

    class Frog {
        +sound() void
    }

    Animal <|.. Dog
    Animal <|.. Cat
    Animal <|.. Frog

    class AnimalFactory {
        <<abstract>>
        +createAnimal()* Animal
    }

    class DogFactory {
        +createAnimal() Animal
    }

    class CatFactory {
        +createAnimal() Animal
    }

    class FrogFactory {
        +createAnimal() Animal
    }

    AnimalFactory <|-- DogFactory
    AnimalFactory <|-- CatFactory
    AnimalFactory <|-- FrogFactory

    DogFactory ..> Dog : creates
    CatFactory ..> Cat : creates
    FrogFactory ..> Frog : creates
```

Factory Method-ը կարող է օգնել պահպանել Open/Closed Principle-ը (OCP), քանի որ նոր տեսակի օբյեկտ ավելացնելու համար հնարավոր է ստեղծել նոր Concrete Product և համապատասխան Concrete Creator՝ առանց արդեն գոյություն ունեցող Factory դասերը փոփոխելու։ Այն նաև նպաստում է Dependency Inversion Principle-ին (DIP), քանի որ հիմնական ծրագրային տրամաբանությունը կարող է կախված լինել ընդհանուր աբստրակցիաներից, այլ ոչ թե կոնկրետ դասերից։ Սակայն SOLID սկզբունքներին համապատասխանությունը կախված է ամբողջ համակարգի նախագծումից։

Այս օրինակում, եթե ցանկանում ենք ավելացնել նոր կենդանի, օրինակ՝ `Lion`, կարող ենք ստեղծել նոր `Lion` class, որն իրականացնում է `Animal` ինտերֆեյսը, և համապատասխան `LionFactory` class, որն իրականացնում է `AnimalFactory`-ի `createAnimal()` մեթոդը։

Այսպիսով, Factory Method-ը թույլ է տալիս ընդլայնել օբյեկտների ստեղծման հնարավորությունները՝ պահպանելով ստեղծման գործընթացի ճկունությունը և առանձնացնելով օբյեկտների ստեղծումը դրանց օգտագործումից։