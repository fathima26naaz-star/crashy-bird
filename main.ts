let list: number[] = []
input.onButtonPressed(Button.A, function () {
    Bird.change(LedSpriteProperty.Y, 1)
})
input.onButtonPressed(Button.B, function () {
    Bird.change(LedSpriteProperty.Y, -1)
})
let Ticks = 0
let Bird: game.LedSprite = null
let Index = 0
let Obstacles: number[] = []
Bird = game.createSprite(0, 2)
Bird.set(LedSpriteProperty.Blink, 300)
basic.forever(function () {
    while (Obstacles.length > 0 && Obstacles[0].get(LedSpriteProperty.X) == 0) {
        Obstacles.removeAt(0).delete()
    }
    for (let Obstacles2 of Obstacles) {
        Obstacles2.change(LedSpriteProperty.X, -1)
        if (true) {
            Obstacles2 = 0
            for (let Index = 0; Index <= 4; Index++) {
                if (true) {
                	
                }
            }
        }
        for (let value of list) {
            if (true) {
            	
            }
        }
        Ticks += 1
        basic.pause(1000)
    }
})
