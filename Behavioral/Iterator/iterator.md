## Iterator Design Pattern 
Iterator Design Pattern - ը թույլ է տալիս հերթականությամբ անցնել զանգվածի (Array) կամ այլ տվյալների կառուցվածքի բոլոր տարրերի վրայով՝ առանց բացահայտելու դրանց ներքին կառուցվածքը կամ պահպանման ձևը։ Այն առանձնացնում է տարրերով անցնելու գործընթացը տվյալների պահպանման ձևից՝ տրամադրելով միասնական մեթոդներ, օրինակ՝ `next()`՝ հաջորդ տարրը ստանալու համար։ Այս մոտեցման շնորհիվ հնարավոր է աշխատել տարբեր տվյալների կառուցվածքների հետ նույն ձևով՝ առանց իմանալու, թե ինչպես են դրանց տվյալները կազմակերպված ներսում։ Iterator Pattern-ը կոդը դարձնում է ավելի կազմակերպված, ճկուն և հեշտ ընդլայնվող։

**How the example works:**

Այս օրինակում `Iterator` ինտերֆեյսը սահմանում է `next()` և `hasNext()` մեթոդները, որոնք օգտագործվում են հավաքածուի տարրերով հերթով անցնելու համար։
`Aggregate` ինտերֆեյսը սահմանում է `createIterator()` մեթոդը, որի միջոցով ստեղծվում է հավաքածուի Iterator-ը։
`NumberCollection` դասը պահում է թվերի զանգվածը և հանդես է գալիս որպես Concrete Aggregate։ Դրա `createIterator()` մեթոդը վերադարձնում է `NumberIterator` օբյեկտ։
`NumberIterator` դասը հանդես է գալիս որպես Concrete Iterator։ Այն պահում է ընթացիկ դիրքը `index` փոփոխականի միջոցով։ `hasNext()` մեթոդը ստուգում է՝ արդյոք դեռ կան տարրեր, իսկ `next()` մեթոդը վերադարձնում է հաջորդ տարրը և տեղափոխում ցուցիչը հաջորդ դիրք։
Օրինակի վերջում ստեղծվում է `NumberCollection` օբյեկտ՝ `[1, 2, 3]` զանգվածով։ Այնուհետև ստեղծվում է Iterator, որի միջոցով `while` ցիկլը հերթով ստանում և ցուցադրում է բոլոր տարրերը։
Այսպիսով, հավաքածուն և դրա տարրերով անցնելու տրամաբանությունը առանձնացված են միմյանցից։

```mermaid
classDiagram
    class Iterator~T~ {
        <<interface>>
        +next(): T
        +hasNext(): boolean
    }

    class Aggregate~T~ {
        <<interface>>
        +createIterator(): Iterator
    }

    class NumberIterator {
        -index: number
        -numbers: number[]
        +hasNext(): boolean
        +next(): number
    }

    class NumberCollection {
        -numbers: number[]
        +createIterator(): Iterator
    }

    Iterator <|.. NumberIterator
    Aggregate <|.. NumberCollection
    NumberCollection --> NumberIterator : creates
    NumberIterator --> Aggregate : iterates over
```