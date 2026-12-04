# The Abronath

- **Type:** Event
- **ID:** `STH_abronath.216`
- **Listed in:** [Events > STH_abronath](https://www.stnewhorizons.org/ai/events/groups/sth-abronath.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_abronath&selectedEvent=STH_abronath.216](https://www.stnewhorizons.org/events.html?namespace=STH_abronath&selectedEvent=STH_abronath.216)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_abronath` (faction: generic, category: misc, 31 events)
- **Title:** The Abronath (text key `STH_abronath.216.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_abronath_part` ([image](https://www.stnewhorizons.org/pictures/abronath_part.webp))
- **Source file:** `STH_abronath_event.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

We have found parts of the Abronath available from the following states.

\[owns_r_abronath_1.GetName\]

\[owns_r_abronath_2.GetName\]

\[owns_r_abronath_3.GetName\]

Our agents can approach these countries to see if they would be willing to sell a part of the Abronath to us.

## Description variant 2 of 2

With all the pieces of the Abronath destroyed there are no pieces to buy or sell.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"owns_full_abronath"* is set
- Has Relic: Inner Abronath Piece OR Has Relic: Middle Abronath Piece OR Has Relic: Outer Abronath Piece

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Has Relic: Inner Abronath Piece
- **Then do:**
  - Set country flag *"owns_r_abronath_1"* (7 days)
  - Remember this as target *"owns_r_abronath_1"*
- **If the following is true:**
  - Has Relic: Middle Abronath Piece
- **Then do:**
  - Set country flag *"owns_r_abronath_2"* (7 days)
  - Remember this as target *"owns_r_abronath_2"*
- **If the following is true:**
  - Has Relic: Outer Abronath Piece
- **Then do:**
  - Set country flag *"owns_r_abronath_3"* (7 days)
  - Remember this as target *"owns_r_abronath_3"*
- Set country flag *"r_abronath_buyer"* (30 days)
- **Pick a random country:**
  - **Where:**
    - Has Relic: Inner Abronath Piece
  - Remember this as target *"r_abronath_1_country"*
  - Set country flag *"r_abronath_1_country"* (7 days)
- **Pick a random country:**
  - **Where:**
    - Has Relic: Middle Abronath Piece
  - Remember this as target *"r_abronath_2_country"*
  - Set country flag *"r_abronath_2_country"* (7 days)
- **Pick a random country:**
  - **Where:**
    - Has Relic: Outer Abronath Piece
  - Remember this as target *"r_abronath_3_country"*
  - Set country flag *"r_abronath_3_country"* (7 days)

## Options (4)

1. Buy section one.
2. Buy section two.
3. Buy section three.
4. Cancel the sale.

## Option 1 of 4: Buy section one.

Button text key: `STH_abronath.216.a`

### Shows if

The option is only shown if:

- **None of these:**
  - Has Relic: Inner Abronath Piece
  - Global flag *"destroyed_r_abronath_1"* is set

### Effects

- Set country flag *"r_abronath_1_buying"* (20 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"r_abronath_1_country"* is set
  - Trigger event [STH_abronath.217](https://www.stnewhorizons.org/ai/events/STH_abronath.217.md)

### Triggers events

- [A bid for a section of Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.217.md) (`STH_abronath.217`)

### Flags set

`r_abronath_1_buying`

## Option 2 of 4: Buy section two.

Button text key: `STH_abronath.216.b`

### Shows if

The option is only shown if:

- **None of these:**
  - Has Relic: Middle Abronath Piece
  - Global flag *"destroyed_r_abronath_2"* is set

### Effects

- Set country flag *"r_abronath_2_buying"* (20 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"r_abronath_2_country"* is set
  - Trigger event [STH_abronath.217](https://www.stnewhorizons.org/ai/events/STH_abronath.217.md) after 5 days

### Triggers events

- [A bid for a section of Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.217.md) (`STH_abronath.217`)

### Flags set

`r_abronath_2_buying`

## Option 3 of 4: Buy section three.

Button text key: `STH_abronath.216.c`

### Shows if

The option is only shown if:

- **None of these:**
  - Has Relic: Outer Abronath Piece
  - Global flag *"destroyed_r_abronath_3"* is set

### Effects

- Set country flag *"r_abronath_3_buying"* (20 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"r_abronath_3_country"* is set
  - Trigger event [STH_abronath.217](https://www.stnewhorizons.org/ai/events/STH_abronath.217.md) after 5 days

### Triggers events

- [A bid for a section of Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.217.md) (`STH_abronath.217`)

### Flags set

`r_abronath_3_buying`

## Option 4 of 4: Cancel the sale.

Button text key: `STH_abronath.212.z`

## Triggered By (1)

Events that fire this event:

- [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.211.md) (`STH_abronath.211`) - via option 2 "Purchase a section of the Abronath."

## Triggers (1)

Events this event fires:

- [A bid for a section of Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.217.md) (`STH_abronath.217`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.211.md) (`STH_abronath.211`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.211.md) (`STH_abronath.211`)
- depth 1: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.212.md) (`STH_abronath.212`)
- depth 1: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.216.md) (`STH_abronath.216`) <- **this event**
- depth 2: [Purchase a section of the Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.213.md) (`STH_abronath.213`)
- depth 2: [A bid for a section of Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.217.md) (`STH_abronath.217`)
- depth 3: [\[r_abronath_buy.GetName\] agree to purchase section](https://www.stnewhorizons.org/ai/events/STH_abronath.214.md) (`STH_abronath.214`)
- depth 3: [\[r_abronath_reject.GetName\] decline to purchase](https://www.stnewhorizons.org/ai/events/STH_abronath.215.md) (`STH_abronath.215`)
- depth 3: [Purchase complete](https://www.stnewhorizons.org/ai/events/STH_abronath.218.md) (`STH_abronath.218`)
- depth 3: [Offer rejected](https://www.stnewhorizons.org/ai/events/STH_abronath.219.md) (`STH_abronath.219`)

## Flags set by this event

`owns_r_abronath_1`, `owns_r_abronath_2`, `owns_r_abronath_3`, `r_abronath_1_buying`, `r_abronath_1_country`, `r_abronath_2_buying`, `r_abronath_2_country`, `r_abronath_3_buying`, `r_abronath_3_country`, `r_abronath_buyer`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
