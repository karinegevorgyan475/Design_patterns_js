class Makeup_Tools{
    public eye_shadow?: string;
    public blush?: string;
    public lipstick?: string;
    public powder?: string;
    public eye_liner?: string;
}

interface MakeupBuilder {
    setEyeShadow(color: string): this;
    setBlush(color: string): this;
    setLipstick(color: string): this;
    setPowder(shade: string): this;
    setEyeLiner(color: string): this;
    build(): Makeup_Tools;
}


class BeautySalon implements MakeupBuilder {
    private makeup: Makeup_Tools;

    constructor() {
        this.makeup = new Makeup_Tools();
    }

    setEyeShadow(eye_shadow_color: string): this {
        this.makeup.eye_shadow = eye_shadow_color;
        return this;
    }

    setBlush(blush_color: string): this {
        this.makeup.blush = blush_color;
        return this;
    };

    setLipstick(lipstick_color: string): this {
        this.makeup.lipstick = lipstick_color;
        return this;
    }

    setPowder(powder_shade: string): this {
        this.makeup.powder = powder_shade;
        return this;
    }

    setEyeLiner(eye_liner_color: string): this {
        this.makeup.eye_liner = eye_liner_color;
        return this;
    }

    build(): Makeup_Tools {
        const completedMakeup = this.makeup;
        this.makeup = new Makeup_Tools();
        return completedMakeup;
    }
}

// Director
class MakeupDirector {
    constructor(private builder: MakeupBuilder) {}

    makeFullMakeup(): Makeup_Tools {
        return this.builder
            .setEyeShadow("Yellow")
            .setBlush("pink")
            .setLipstick("Nude")
            .setPowder("dark")
            .setEyeLiner("brown")
            .build();
    }

    makeSimpleMakeup(): Makeup_Tools {
        return this.builder
            .setEyeShadow("Yellow")
            .setLipstick("Nude")
            .setEyeLiner("brown")
            .build();
    }
}


const builder = new BeautySalon();
const director = new MakeupDirector(builder);

const makeup1 = director.makeFullMakeup();
console.log(makeup1);

const makeup2 = director.makeSimpleMakeup();
console.log(makeup2);
