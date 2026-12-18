# Singleton Design Pattern
Singleton-ը Creational Design Pattern է, որի նպատակն է ապահովել, որ տվյալ class-ից ստեղծվի միայն մեկ instance, և այդ նույն instance-ը հասանելի լինի ծրագրի տարբեր հատվածներից։
Այսինքն՝ բոլոր հատվածներն օգտագործում են նույն օբյեկտը, ոչ թե առանձին օբյեկտներ։
Singleton-ը հատկապես օգտակար է այն դեպքերում, երբ մեզ անհրաժեշտ է ունենալ մեկ ընդհանուր օբյեկտ։
Օրինակ՝ պատկերացնենք, որ ունենք դպրոցի զանգի համակարգ։ Մեկ դպրոցի համար անհրաժեշտ չէ յուրաքանչյուր դասարանի համար ստեղծել առանձին զանգի համակարգ։ Կարող ենք ունենալ մեկ ընդհանուր զանգ, որը կօգտագործեն բոլոր դասարանները։
Singleton-ը միանգամից լուծում է երկու խնդիր.

1. Ապահովում է, որ class-ից ստեղծվի միայն մեկ instance։
2. Ապահովում է այդ instance-ին հասանելիություն ծրագրի տարբեր հատվածներից։

Սակայն Singleton-ը կարող է խախտել Single Responsibility Principle-ը, քանի որ class-ը պատասխանատու է ոչ միայն իր հիմնական աշխատանքը կատարելու, այլև սեփական instance-ի ստեղծումն ու կառավարումը վերահսկելու համար։
Սովորաբար Singleton-ի instance-ը պահվում է private static փոփոխականի մեջ, իսկ դրան հասանելիություն ստանալու համար օգտագործվում է public մեթոդ կամ property։



```mermaid
classDiagram
    class SchoolBell {
        - static SchoolBell instance
        - SchoolBell()
        + static getInstance() SchoolBell
        + ring() void
    }

    SchoolBell --> SchoolBell : returns same instance