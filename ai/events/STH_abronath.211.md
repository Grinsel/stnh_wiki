# The Abronath

- **Type:** Event
- **ID:** `STH_abronath.211`
- **Listed in:** [Events > STH_abronath](https://www.stnewhorizons.org/ai/events/groups/sth-abronath.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_abronath&selectedEvent=STH_abronath.211](https://www.stnewhorizons.org/events.html?namespace=STH_abronath&selectedEvent=STH_abronath.211)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_abronath` (faction: generic, category: misc, 31 events)
- **Title:** The Abronath (text key `STH_abronath.211.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_abronath_part` ([image](https://www.stnewhorizons.org/pictures/abronath_part.webp))
- **Source file:** `STH_abronath_event.txt`

## Description

We have obtained the a number of components that make up the mysterious Abronath device, our agents have identified the following countries who have also obtained parts of the device.

\[r_abronath_1_country.GetName\]

\[r_abronath_2_country.GetName\]

\[r_abronath_3_country.GetName\]

We have a number of options, we can destroy our existing piece of the device to keep it out of enemy hands, purchase another section of the device or attempt to sell one of the pieces.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Has Relic: Inner Abronath Piece
  - Remember this as target *"r_abronath_1_country"*
- **Pick a random country:**
  - **Where:**
    - Has Relic: Middle Abronath Piece
  - Remember this as target *"r_abronath_2_country"*
- **Pick a random country:**
  - **Where:**
    - Has Relic: Outer Abronath Piece
  - Remember this as target *"r_abronath_3_country"*

## Options (6)

1. Sell a section of the Abronath.
2. Purchase a section of the Abronath.
3. Destroy Section 1.
4. Destroy Section 2.
5. Destroy Section 3.
6. Close.

## Option 1 of 6: Sell a section of the Abronath.

Button text key: `STH_abronath.211.a`

### Effects

- Trigger event [STH_abronath.212](https://www.stnewhorizons.org/ai/events/STH_abronath.212.md)

### Triggers events

- [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.212.md) (`STH_abronath.212`)

## Option 2 of 6: Purchase a section of the Abronath.

Button text key: `STH_abronath.211.b`

### Shows if

The option is only shown if:

- **Any one of:**
  - **For any country where:**
    - Has Relic: Inner Abronath Piece
    - **Not:** Is the same as The root scope
  - **For any country where:**
    - Has Relic: Middle Abronath Piece
    - **Not:** Is the same as The root scope
  - **For any country where:**
    - Has Relic: Outer Abronath Piece
    - **Not:** Is the same as The root scope

### Effects

- Trigger event [STH_abronath.216](https://www.stnewhorizons.org/ai/events/STH_abronath.216.md)

### Triggers events

- [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.216.md) (`STH_abronath.216`)

## Option 3 of 6: Destroy Section 1.

Button text key: `STH_abronath.211.c`

### Shows if

The option is only shown if:

- Has Relic: Inner Abronath Piece

### Effects

- Remove Relic: Inner Abronath Piece
- Set global flag *"destroyed_r_abronath_1"*

### Flags set

`destroyed_r_abronath_1`

## Option 4 of 6: Destroy Section 2.

Button text key: `STH_abronath.211.d`

### Shows if

The option is only shown if:

- Has Relic: Middle Abronath Piece

### Effects

- Remove Relic: Middle Abronath Piece
- Set global flag *"destroyed_r_abronath_2"*

### Flags set

`destroyed_r_abronath_2`

## Option 5 of 6: Destroy Section 3.

Button text key: `STH_abronath.211.e`

### Shows if

The option is only shown if:

- Has Relic: Outer Abronath Piece

### Effects

- Remove Relic: Outer Abronath Piece
- Set global flag *"destroyed_r_abronath_3"*

### Flags set

`destroyed_r_abronath_3`

## Option 6 of 6: Close.

Button text key: `STH_abronath.211.f`

## Triggers (2)

Events this event fires:

- [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.212.md) (`STH_abronath.212`) - from option 1
- [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.216.md) (`STH_abronath.216`) - from option 2

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.211.md) (`STH_abronath.211`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.211.md) (`STH_abronath.211`) <- **this event**
- depth 1: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.212.md) (`STH_abronath.212`)
- depth 1: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.216.md) (`STH_abronath.216`)
- depth 2: [Purchase a section of the Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.213.md) (`STH_abronath.213`)
- depth 2: [A bid for a section of Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.217.md) (`STH_abronath.217`)
- depth 3: [\[r_abronath_buy.GetName\] agree to purchase section](https://www.stnewhorizons.org/ai/events/STH_abronath.214.md) (`STH_abronath.214`)
- depth 3: [\[r_abronath_reject.GetName\] decline to purchase](https://www.stnewhorizons.org/ai/events/STH_abronath.215.md) (`STH_abronath.215`)
- depth 3: [Purchase complete](https://www.stnewhorizons.org/ai/events/STH_abronath.218.md) (`STH_abronath.218`)
- depth 3: [Offer rejected](https://www.stnewhorizons.org/ai/events/STH_abronath.219.md) (`STH_abronath.219`)

## Flags set by this event

`destroyed_r_abronath_1`, `destroyed_r_abronath_2`, `destroyed_r_abronath_3`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
