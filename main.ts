let sel = 0
input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Diamond)
    basic.showIcon(IconNames.SmallDiamond)
    basic.showIcon(IconNames.Diamond)
    basic.showIcon(IconNames.SmallDiamond)
    basic.clearScreen()
    sel = randint(1, 5)
    if (true) {
        basic.showString("TOMA TODO")
    } else if (false) {
        basic.showString("PONE 1")
    } else if (false) {
        basic.showString("PONE 2")
    } else if (false) {
        basic.showString("TOMA 1")
    } else if (false) {
        basic.showString("TOMA 2")
    } else {
        basic.showString("TODOS PONEN")
    }
})
