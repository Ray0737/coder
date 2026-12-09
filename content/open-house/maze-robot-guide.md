---
title: Maze robot guide
summary: How we run the Open House 2026 demo: a mecanum robot that a visitor steers out of a tunnel using only distance numbers.
---

> [!aha] The visitor cannot see what the robot sees, because it sees nothing. There is no camera. Distance numbers are the only clue to where the walls are.

## The game

| Part | How it works |
|---|---|
| Goal | Drive the robot out of the tunnel or maze |
| Driver | A visitor, with the keyboard |
| Clue | Ultrasonic distance readings on screen |
| Score | Drive time, printed when you quit |
| Not used | Camera, automatic driving |

> [!warn] **Plan and current code differ.** The plan is **three** sensors: 1 front, 2 right and 3 left. The code in the repository today reads **one** front sensor only. The three-sensor part below still has to be built and tested.

## The robot

It reuses the four-wheel mecanum base from our M.5 final project.

| Part | Job |
|---|---|
| Raspberry Pi 4 | Runs the Python program |
| 2 motor driver boards (L298N type) | One for each side |
| 4 DC motors with mecanum wheels | Move in any direction |
| HC-SR04 ultrasonic sensors | 1 in the code, 3 fitted |
| 2S lithium-ion pack | Power |

```
              FRONT (battery)
          FL ┌───────────┐ FR
     left    │   sensor  │    right
     sensor  │   (front) │    sensor
          RL └───────────┘ RR
              BACK (Raspberry Pi)
```

## Why mecanum wheels

Each wheel has slanted rollers, so the robot can slide sideways without turning. That helps in a narrow tunnel.

| Move | FL | FR | RL | RR |
|---|---|---|---|---|
| Forward | + | + | + | + |
| Backward | − | − | − | − |
| Slide left | − | + | + | − |
| Slide right | + | − | − | + |
| Turn left | − | + | − | + |
| Turn right | + | − | + | − |

## Power and signals

The battery feeds two paths. One powers the brain, the other powers the muscles.

```
2S battery ─┬─> voltage adapter (step down) ──> Raspberry Pi
            │                                      │
            │                          GPIO signals: EN and IN
            │                                      v
            └────────── motor power ───────> motor driver boards ──> motors

GND: battery (−), adapter, Pi and both drivers all joined
```

| Path | From | To | Carries |
|---|---|---|---|
| Pi power | Battery, through the voltage adapter | Raspberry Pi | Steady low voltage for the computer |
| Motor power | Battery, wired directly | Motor driver boards | The large current the motors need |
| Control | Pi GPIO | EN and IN pins on the drivers | Small signals only, no motor power |
| Output | Driver terminals | Four motors | Switched battery power |

`IN` pins choose the direction. `EN` pins set the speed with PWM.

- Set and measure the adapter output **before** connecting the Pi. A Pi 4 needs 5 V and an adapter able to give about 3 A
- Never connect the battery straight to the Pi
- Do not power the Pi from the 5 V pin of a motor driver board
- Without the common ground the drivers cannot read the signals correctly
- Put the power switch where it cuts **both** paths, and check polarity before switching on

## Wiring

Pin numbers are **BCM** numbers, not positions on the header.

| Signal | Left board | Right board |
|---|---|---|
| ENA | 21 | 8 |
| ENB | 20 | 25 |
| IN1 | 16 | 24 |
| IN2 | 12 | 23 |
| IN3 | 1 | 18 |
| IN4 | 7 | 15 |

| Sensor | TRIG | ECHO | Status |
|---|---|---|---|
| Ultrasonic 1, front | 10 | 9 | In the code now |
| Ultrasonic 2, right | 3 | 2 | Chosen, not in the code yet |
| Ultrasonic 3, left | 27 | 17 | Chosen, not in the code yet |

Join all grounds: Pi, both motor boards and every sensor.

> [!warn] **Protect the Pi from the ECHO pin.** An HC-SR04 powered by 5 V sends 5 V back, and Pi pins take only 3.3 V. Put a voltage divider on every ECHO wire (for example 1 kΩ from ECHO to the pin, and 2 kΩ from the pin to ground). Check the robot before powering it, even if the front sensor has worked so far.

> [!warn] **GPIO 2 and GPIO 3 are special.** They are the I2C pins, and the Pi has 1.8 kΩ pull-up resistors to 3.3 V fixed on them. With the 1 kΩ and 2 kΩ divider, a LOW on ECHO then reads about 0.9 V, which is close to the Pi's LOW limit, so readings can fail. On ECHO (GPIO 2) use a smaller divider, for example 330 Ω from ECHO to the pin and 680 Ω from the pin to ground (about 0.4 V LOW and 3.4 V HIGH, calculated, not measured). Keep I2C turned off in `raspi-config`. Test this sensor first.

### Where those pins are on the Pi

The code uses **GPIO (BCM) numbers**. The header has its own **physical pin** numbers. Click a pin to see both and what the robot has on it.

```widget
openhousepins
```

| Signal | Left board GPIO | Header pin | Right board GPIO | Header pin |
|---|---|---|---|---|
| ENA | GPIO 21 | **40** | GPIO 8 | **24** |
| ENB | GPIO 20 | **38** | GPIO 25 | **22** |
| IN1 | GPIO 16 | **36** | GPIO 24 | **18** |
| IN2 | GPIO 12 | **32** | GPIO 23 | **16** |
| IN3 | GPIO 1 | **28** | GPIO 18 | **12** |
| IN4 | GPIO 7 | **26** | GPIO 15 | **10** |

| Sensor | TRIG GPIO | Header pin | ECHO GPIO | Header pin |
|---|---|---|---|---|
| Ultrasonic 1, front | GPIO 10 | **19** | GPIO 9 | **21** |
| Ultrasonic 2, right | GPIO 3 | **5** | GPIO 2 | **3** |
| Ultrasonic 3, left | GPIO 27 | **13** | GPIO 17 | **11** |

Ground is on header pins 6, 9, 14, 20, 25, 30, 34 and 39. 5V is on pins 2 and 4.

### One 5V pin, three sensors

The upper 5V pin (header pin 2) feeds all three ultrasonic sensors: cut the wire into three branches and solder them.

```
header pin 2 (5V) ──── one wire ───┬──> VCC  front sensor
                                   ├──> VCC  left sensor
                                   └──> VCC  right sensor
```

- Solder with the power **off**, and cover every joint with heat shrink so it cannot touch another pin
- Check with a multimeter that 5V and GND are not shorted before switching on
- Each sensor also needs **GND** back to the Pi. One ground pin each: ultrasonic 1 (front) uses header pin 9, ultrasonic 2 (right) pin 14 and ultrasonic 3 (left) pin 20
- Each sensor still needs its **own** voltage divider on ECHO. Do not join the three ECHO wires
- Pin 4 is already used: it brings power into the Pi. Do not move it. Because the Pi is fed through the header, set the adapter to 5.0 to 5.1 V before connecting

## Motor drivers and wire colours

The two boards are the same type, with their heat sinks side by side in the middle, but **one is turned 180° compared with the other**. Look from above with the battery at the top.

Each board has three screw blocks:

| Block | Screws | Connects to |
|---|---|---|
| Front end | 2 | The front motor on that side |
| Back end | 2 | The rear motor on that side |
| Outer side | 3 | Battery 12V and GND (the third screw is 5V) |

```
                   FRONT (battery)

           RED  BLK                   RED  BLK
          ┌─┴────┴──────┐            ┌─┴────┴──────┐
  12V  ───┤             │            │         ENB │
  GND  ───┤             │            │         IN4 │
   5V  ───┤             │            │         IN3 │
          │    LEFT     │            │    RIGHT    │
          │ ENA         │            │         IN2 │
          │ IN1         │            │         IN1 │
          │ IN2         │            │         ENA │
          │ IN3         │            │             ├───  5V
          │ IN4         │            │             ├───  GND
          │ ENB         │            │             ├───  12V
          └─┬────┬──────┘            └─┬────┬──────┘
           BLK  RED                   BLK  RED

                   BACK (Raspberry Pi)
```

### Motor screws, as you look from above

| Terminal | Left screw | Right screw |
|---|---|---|
| Front end, both boards | Red | Black |
| Back end, both boards | Black | Red |

### Battery screws

| Board | 12V is the |
|---|---|
| Left driver | **Upper** screw of the three |
| Right driver | **Lower** screw of the three |

The order is mirrored because the right board is turned round. Do not copy one side to the other. Do not power the Pi from the 5V screw.

| Wheel | Board | Outputs | Direction pins (GPIO) | Speed pin (GPIO) |
|---|---|---|---|---|
| Front left | Left | OUT1, OUT2 | IN1 = 16, IN2 = 12 | ENA = 21 |
| Rear left | Left | OUT3, OUT4 | IN3 = 1, IN4 = 7 | ENB = 20 |
| Front right | Right | OUT3, OUT4 | IN3 = 18, IN4 = 15 | ENB = 25 |
| Rear right | Right | OUT1, OUT2 | IN1 = 24, IN2 = 23 | ENA = 8 |

### Motor wires: red even, black odd

| Wire | Goes to |
|---|---|
| Red | Even outputs: OUT2 and OUT4 |
| Black | Odd outputs: OUT1 and OUT3 |

Follow this on all four motors. The right-side motors face the other way, so in software `WHEEL_INVERT` is on for front right and rear right. Do **not** also swap their wires, or the two changes cancel out.

### Power wires are a different thing

On the screw terminals for battery power, red is **positive** and goes to the board's motor supply input (often marked 12V or VS), and black is **negative** and goes to GND. The even and odd rule is only for the motor wires. Reversed power can destroy the board.

## Get it running

```bash
git clone https://github.com/eai-spsm/Openhouse2026.git
cd Openhouse2026
pip3 install RPi.GPIO
python3 main.py
```

On newer Raspberry Pi OS, `pip3 install` may be refused. Use `sudo apt install python3-rpi.gpio` instead. The serial console should be off, because GPIO 15 is also the serial receive pin.

| File | Use |
|---|---|
| `main.py` | The game: driving plus live distance |
| `default_control.py` | Driving without the sensor, for wiring tests |
| `ultrasonic_test.py` | Sensor only, motors do not move |
| `movement/movement.py` | Pins, speeds and wheel tuning |
| `guidance/` | Estimated position and heading |

## Where to fix things in movement.py

The file is `movement/movement.py`. Line numbers are from commit `e282e41` and move when the file is edited, so search for the name if they do not match.

| Problem | Change | Line |
|---|---|---|
| A motor board wire moved to another pin | `ENA_L`, `ENB_L`, `IN1` to `IN4` (left), `ENA_R`, `ENB_R`, `IN5` to `IN8` (right) | 7 to 20 |
| Sensor on other pins | `TRIG`, `ECHO` | 23, 24 |
| Too fast or too slow | `DEFAULT_SPEED` | 26 |
| Sliding sideways too fast, or glitching | `DEFAULT_STRAFE_SPEED` | 30 |
| One wheel turns the wrong way | `WHEEL_INVERT` | 36 |
| Drifts or spins while sliding | `WHEEL_TRIM` | 43 |
| Pi resets or SSH drops when starting | `SOFT_START_STEPS`, `SOFT_START_STEP_DELAY_S` | 56, 57 |
| The wrong wheel answers a command | `self._pwm` (speed pins) and `self._pins` (direction pins) | 91 to 105 |
| A move drives the wrong wheel pattern | `forward` to `rotate_right` | 185 to 203 |
| Distance reading | `get_distance` | 207 |

Right board pins are called `IN5` to `IN8` in the code. On the board they are printed `IN1` to `IN4`.

```python
WHEEL_INVERT = {"fl": False, "fr": True, "rl": False, "rr": True}   # line 36
WHEEL_TRIM = {"fl": 0.9, "fr": 0.9, "rl": 1.0, "rr": 1.0}           # line 43
```

**Test wheels in this order:** press `1`, `2`, `3`, `4`. If the **wrong wheel** moves, fix the wiring or lines 91 to 105. If the right wheel moves the **wrong way**, flip it in `WHEEL_INVERT`. Only then tune `WHEEL_TRIM`.

`GuidedDrive` also has speed estimates in `guidance/guided_drive.py`. Change those if the position shown on screen is far off.

### Optional: stop before a wall

`OBSTACLE_CM` is on line 31, but nothing uses it now. To use it for forward moves, change `forward` to:

```python
    def forward(self, speed=None):
        distance = self.get_distance()
        if distance is not None and distance < OBSTACLE_CM:
            self.stop()
            return
        self.set_wheels(1, 1, 1, 1, speed=speed)
```

This checks only at the moment `W` is pressed. It does **not** stop a robot that is already moving. That needs a check inside the loop in `main.py`. Not tested on the robot.

## Controls

| Key | Action |
|---|---|
| `W`, `S` | Forward, backward |
| `A`, `D` | Slide left, slide right |
| `Q`, `E` | Turn left, turn right |
| `Space` | Stop |
| `B` | Turn around |
| `T` | Turn by a typed angle |
| `+`, `-` | Speed up, slow down |
| `H` | Halt and lock the keys |
| `R` | Reset the position estimate |
| `1` to `4` | Spin one wheel, for testing |
| `X` | Quit |

A wheel keeps turning until you press `Space` or another command. The code does **not** stop the robot before a wall.

## Reading three sensors (not in the repository yet)

Fire them one at a time with a short gap, so one sensor does not hear another's echo.

```python
import time
import RPi.GPIO as GPIO

SENSORS = {"front": (10, 9), "right": (3, 2), "left": (27, 17)}   # (TRIG, ECHO)

GPIO.setmode(GPIO.BCM)
for trig, echo in SENSORS.values():
    GPIO.setup(trig, GPIO.OUT, initial=GPIO.LOW)
    GPIO.setup(echo, GPIO.IN)

def read_cm(trig, echo):
    GPIO.output(trig, True)
    time.sleep(0.00001)
    GPIO.output(trig, False)
    limit = time.time() + 0.04
    while not GPIO.input(echo):
        if time.time() > limit:
            return None
    start = time.time()
    while GPIO.input(echo):
        if time.time() > start + 0.04:
            return None
    return (time.time() - start) * 34300 / 2

try:
    while True:
        values = {}
        for name, pins in SENSORS.items():
            values[name] = read_cm(*pins)
            time.sleep(0.03)
        print("  ".join(f"{n}: {'---' if v is None else round(v)}" for n, v in values.items()))
finally:
    GPIO.cleanup()
```

## Tips to give a visitor

| You read | Try |
|---|---|
| Front is large | Go forward in short taps |
| Front is small | Stop, then turn toward the side with more room |
| Left much smaller than right | Slide right |
| Right much smaller than left | Slide left |
| `---` | No echo: too far, or a slanted surface. Move a little and read again |

## Before the event

1. Lift the robot and press `1` to `4`: each wheel must match its label.
2. Drive `W`, `A` and `D` on the real floor and tune `WHEEL_TRIM` if it drifts.
3. Test the sensors inside the real tunnel material. Soft or slanted walls can give no reading.
4. Charge two battery packs.
5. Agree who stops the robot by hand if the connection drops.

| Problem | Likely cause | Fix |
|---|---|---|
| SSH drops when motors start | Shared battery sags and the Pi browns out | Give the Pi its own supply |
| Drives diagonally on `W` | One wheel direction is wrong | Test wheels, flip `WHEEL_INVERT` |
| Spins while sliding | Wheel speeds differ | Adjust `WHEEL_TRIM` a little |
| Distance always `---` | Wiring or ground | Run `ultrasonic_test.py` and check wires |
| Position on screen is wrong | It is only an estimate, there are no wheel encoders | Press `R` at a known spot |

> [!warn] If the program or the Wi-Fi connection fails while moving, the motors may keep running. Keep a person beside the maze who can lift the robot or switch off the power.
