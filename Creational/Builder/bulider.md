# Builder Design Pattern

Builder Design Pattern-ը Creational Design Pattern է, որն օգտագործվում է բարդ օբյեկտներ քայլ առ քայլ ստեղծելու համար։ Այն օբյեկտի ստեղծման գործընթացը տեղափոխում է առանձին Builder class, որը պատասխանատու է օբյեկտի properties-ները սահմանելու և վերջնական օբյեկտը վերադարձնելու համար՝ սովորաբար `build()` մեթոդի միջոցով։ Builder-ը հատկապես օգտակար է, երբ class-ն ունի բազմաթիվ properties, որոնցից որոշները պարտադիր են, իսկ մյուսները՝ optional, և թույլ է տալիս խուսափել բազմաթիվ պարամետրերով constructor-ներից։ Builder Pattern-ն ինքնին չի խախտում SOLID սկզբունքները։ Ճիշտ կիրառման դեպքում այն օգնում է պահպանել SRP-ն՝ օբյեկտի կառուցման պատասխանատվությունն առանձնացնելով բուն օբյեկտի հիմնական տրամաբանությունից։

## UML Class Diagram

```mermaid
classDiagram
    class Makeup {
        +eye_shadow: string
        +blush: string
        +lipstick: string
        +powder: string
        +eye_liner: string
    }

    class MakeupBuilder {
        <<interface>>
        +setEyeShadow(color: string) this
        +setBlush(color: string) this
        +setLipstick(color: string) this
        +setPowder(shade: string) this
        +setEyeLiner(color: string) this
        +build() Makeup
    }

    class BeautySalon {
        -makeup: Makeup
        +setEyeShadow(color: string) this
        +setBlush(color: string) this
        +setLipstick(color: string) this
        +setPowder(shade: string) this
        +setEyeLiner(color: string) this
        +build() Makeup
    }

    class MakeupDirector {
        -builder: MakeupBuilder
        +makeFullMakeup() Makeup
        +makeSimpleMakeup() Makeup
    }

    MakeupBuilder <|.. BeautySalon : implements
    BeautySalon --> Makeup : builds
    MakeupDirector --> MakeupBuilder : uses
```