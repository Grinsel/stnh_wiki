# The Abronath

- **Type:** Event
- **ID:** `STH_abronath.212`
- **Listed in:** [Events > STH_abronath](https://www.stnewhorizons.org/ai/events/groups/sth-abronath.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_abronath&selectedEvent=STH_abronath.212](https://www.stnewhorizons.org/events.html?namespace=STH_abronath&selectedEvent=STH_abronath.212)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_abronath` (faction: generic, category: misc, 31 events)
- **Title:** The Abronath (text key `STH_abronath.212.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_abronath_part` ([image](https://www.stnewhorizons.org/pictures/abronath_part.webp))
- **Source file:** `STH_abronath_event.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Now that we have decided to sell our section of the Abronath our agents have come to understand that these countries already have a section of the device and might consider purchasing our section of the device off us for a price.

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
- **If the following is true:**
  - Has Relic: Middle Abronath Piece
- **Then do:**
  - Set country flag *"owns_r_abronath_2"* (7 days)
- **If the following is true:**
  - Has Relic: Outer Abronath Piece
- **Then do:**
  - Set country flag *"owns_r_abronath_3"* (7 days)
- Set country flag *"r_abronath_sellor"* (10 days)
- **Pick a random country:**
  - **Where:**
    - Has Relic: Inner Abronath Piece
    - **Not:** Is the same as The root scope
  - Remember this as target *"r_abronath_1_country"*
  - Set country flag *"r_abronath_1_country"* (7 days)
- **Pick a random country:**
  - **Where:**
    - Has Relic: Middle Abronath Piece
    - **Not:** Is the same as The root scope
  - Remember this as target *"r_abronath_2_country"*
  - Set country flag *"r_abronath_2_country"* (7 days)
- **Pick a random country:**
  - **Where:**
    - Has Relic: Outer Abronath Piece
    - **Not:** Is the same as The root scope
  - Remember this as target *"r_abronath_3_country"*
  - Set country flag *"r_abronath_3_country"* (7 days)
- **Pick a random country:**
  - **Where:**
    - **None of these:**
      - Has Relic: Inner Abronath Piece
      - Has Relic: Middle Abronath Piece
      - Has Relic: Outer Abronath Piece
    - **Not:** Is the same as The root scope
  - Remember this as target *"r_abronath_4_country"*
  - Set country flag *"r_abronath_4_country"* (1 days)
- **Pick a random country:**
  - **Where:**
    - **None of these:**
      - Has Relic: Inner Abronath Piece
      - Has Relic: Middle Abronath Piece
      - Has Relic: Outer Abronath Piece
    - **Not:** Is the same as The root scope
  - Remember this as target *"r_abronath_5_country"*
  - Set country flag *"r_abronath_5_country"* (1 days)

## Options (14)

1. Sell Part 1 to \[r_abronath_2_country.GetName\].
2. Sell Part 1 to \[r_abronath_3_country.GetName\].
3. Sell Part 2 to \[r_abronath_1_country.GetName\].
4. Sell Part 2 to \[r_abronath_3_country.GetName\].
5. Sell Part 3 to \[r_abronath_1_country.GetName\].
6. Sell Part 3 to \[r_abronath_2_country.GetName\].
7. Sell Part 1 to \[r_abronath_4_country.GetName\].
8. Sell Part 1 to \[r_abronath_5_country.GetName\].
9. Sell Part 2 to \[r_abronath_4_country.GetName\].
10. Sell Part 2 to \[r_abronath_5_country.GetName\].
11. Sell Part 3 to \[r_abronath_4_country.GetName\].
12. Sell Part 3 to \[r_abronath_5_country.GetName\].
13. Revise the list.
14. Cancel the sale.

## Option 1 of 14: Sell Part 1 to \[r_abronath_2_country.GetName\].

Button text key: `STH_abronath.212.a`

### Requires

The option can only be picked if:

- **Not:** Global flag *"destroyed_r_abronath_1"* is set

### Shows if

The option is only shown if:

- Has Relic: Inner Abronath Piece
- **Not:** Has Relic: Middle Abronath Piece
- Target "r abronath 2 country" exists

### Effects

- Set country flag *"r_abronath_1_selling"* (20 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"r_abronath_2_country"* is set
  - Trigger event [STH_abronath.213](https://www.stnewhorizons.org/ai/events/STH_abronath.213.md)

### Triggers events

- [Purchase a section of the Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.213.md) (`STH_abronath.213`)

### Flags set

`r_abronath_1_selling`

## Option 2 of 14: Sell Part 1 to \[r_abronath_3_country.GetName\].

Button text key: `STH_abronath.212.b`

### Requires

The option can only be picked if:

- **Not:** Global flag *"destroyed_r_abronath_1"* is set

### Shows if

The option is only shown if:

- Has Relic: Inner Abronath Piece
- **Not:** Has Relic: Outer Abronath Piece
- Target "r abronath 3 country" exists

### Effects

- Set country flag *"r_abronath_1_selling"* (20 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"r_abronath_3_country"* is set
  - Trigger event [STH_abronath.213](https://www.stnewhorizons.org/ai/events/STH_abronath.213.md) after 5 days

### Triggers events

- [Purchase a section of the Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.213.md) (`STH_abronath.213`)

### Flags set

`r_abronath_1_selling`

## Option 3 of 14: Sell Part 2 to \[r_abronath_1_country.GetName\].

Button text key: `STH_abronath.212.c`

### Requires

The option can only be picked if:

- **Not:** Global flag *"destroyed_r_abronath_2"* is set

### Shows if

The option is only shown if:

- Has Relic: Middle Abronath Piece
- **Not:** Has Relic: Inner Abronath Piece
- Target "r abronath 1 country" exists

### Effects

- Set country flag *"r_abronath_2_selling"* (20 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"r_abronath_1_country"* is set
  - Trigger event [STH_abronath.213](https://www.stnewhorizons.org/ai/events/STH_abronath.213.md) after 5 days

### Triggers events

- [Purchase a section of the Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.213.md) (`STH_abronath.213`)

### Flags set

`r_abronath_2_selling`

## Option 4 of 14: Sell Part 2 to \[r_abronath_3_country.GetName\].

Button text key: `STH_abronath.212.d`

### Requires

The option can only be picked if:

- **Not:** Global flag *"destroyed_r_abronath_2"* is set

### Shows if

The option is only shown if:

- Has Relic: Middle Abronath Piece
- **Not:** Has Relic: Outer Abronath Piece
- Target "r abronath 3 country" exists

### Effects

- Set country flag *"r_abronath_2_selling"* (20 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"r_abronath_3_country"* is set
  - Trigger event [STH_abronath.213](https://www.stnewhorizons.org/ai/events/STH_abronath.213.md) after 5 days

### Triggers events

- [Purchase a section of the Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.213.md) (`STH_abronath.213`)

### Flags set

`r_abronath_2_selling`

## Option 5 of 14: Sell Part 3 to \[r_abronath_1_country.GetName\].

Button text key: `STH_abronath.212.e`

### Requires

The option can only be picked if:

- **Not:** Global flag *"destroyed_r_abronath_3"* is set

### Shows if

The option is only shown if:

- Has Relic: Outer Abronath Piece
- **Not:** Has Relic: Inner Abronath Piece
- Target "r abronath 3 country" exists

### Effects

- Set country flag *"r_abronath_3_selling"* (20 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"r_abronath_1_country"* is set
  - Trigger event [STH_abronath.213](https://www.stnewhorizons.org/ai/events/STH_abronath.213.md) after 5 days

### Triggers events

- [Purchase a section of the Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.213.md) (`STH_abronath.213`)

### Flags set

`r_abronath_3_selling`

## Option 6 of 14: Sell Part 3 to \[r_abronath_2_country.GetName\].

Button text key: `STH_abronath.212.f`

### Requires

The option can only be picked if:

- **Not:** Global flag *"destroyed_r_abronath_3"* is set

### Shows if

The option is only shown if:

- Has Relic: Outer Abronath Piece
- **Not:** Has Relic: Middle Abronath Piece
- Target "r abronath 2 country" exists

### Effects

- Set country flag *"r_abronath_3_selling"* (20 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"r_abronath_2_country"* is set
  - Trigger event [STH_abronath.213](https://www.stnewhorizons.org/ai/events/STH_abronath.213.md) after 5 days

### Triggers events

- [Purchase a section of the Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.213.md) (`STH_abronath.213`)

### Flags set

`r_abronath_3_selling`

## Option 7 of 14: Sell Part 1 to \[r_abronath_4_country.GetName\].

Button text key: `STH_abronath.212.g`

### Requires

The option can only be picked if:

- **Not:** Global flag *"destroyed_r_abronath_1"* is set

### Shows if

The option is only shown if:

- Has Relic: Inner Abronath Piece
- Target "r abronath 1 country" exists

### Effects

- Set country flag *"r_abronath_1_selling"* (20 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"r_abronath_4_country"* is set
  - Trigger event [STH_abronath.213](https://www.stnewhorizons.org/ai/events/STH_abronath.213.md)

### Triggers events

- [Purchase a section of the Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.213.md) (`STH_abronath.213`)

### Flags set

`r_abronath_1_selling`

## Option 8 of 14: Sell Part 1 to \[r_abronath_5_country.GetName\].

Button text key: `STH_abronath.212.h`

### Requires

The option can only be picked if:

- **Not:** Global flag *"destroyed_r_abronath_1"* is set

### Shows if

The option is only shown if:

- Has Relic: Inner Abronath Piece
- Target "r abronath 5 country" exists

### Effects

- Set country flag *"r_abronath_1_selling"* (20 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"r_abronath_5_country"* is set
  - Trigger event [STH_abronath.213](https://www.stnewhorizons.org/ai/events/STH_abronath.213.md)

### Triggers events

- [Purchase a section of the Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.213.md) (`STH_abronath.213`)

### Flags set

`r_abronath_1_selling`

## Option 9 of 14: Sell Part 2 to \[r_abronath_4_country.GetName\].

Button text key: `STH_abronath.212.i`

### Requires

The option can only be picked if:

- **Not:** Global flag *"destroyed_r_abronath_2"* is set
- Target "r abronath 4 country" exists

### Shows if

The option is only shown if:

- Has Relic: Middle Abronath Piece
- Target "r abronath 4 country" exists

### Effects

- Set country flag *"r_abronath_2_selling"* (20 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"r_abronath_4_country"* is set
  - Trigger event [STH_abronath.213](https://www.stnewhorizons.org/ai/events/STH_abronath.213.md)

### Triggers events

- [Purchase a section of the Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.213.md) (`STH_abronath.213`)

### Flags set

`r_abronath_2_selling`

## Option 10 of 14: Sell Part 2 to \[r_abronath_5_country.GetName\].

Button text key: `STH_abronath.212.j`

### Requires

The option can only be picked if:

- **Not:** Global flag *"destroyed_r_abronath_2"* is set

### Shows if

The option is only shown if:

- Has Relic: Middle Abronath Piece
- Target "r abronath 5 country" exists

### Effects

- Set country flag *"r_abronath_2_selling"* (20 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"r_abronath_5_country"* is set
  - Trigger event [STH_abronath.213](https://www.stnewhorizons.org/ai/events/STH_abronath.213.md)

### Triggers events

- [Purchase a section of the Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.213.md) (`STH_abronath.213`)

### Flags set

`r_abronath_2_selling`

## Option 11 of 14: Sell Part 3 to \[r_abronath_4_country.GetName\].

Button text key: `STH_abronath.212.k`

### Requires

The option can only be picked if:

- **Not:** Global flag *"destroyed_r_abronath_3"* is set

### Shows if

The option is only shown if:

- Has Relic: Outer Abronath Piece
- Target "r abronath 4 country" exists

### Effects

- Set country flag *"r_abronath_3_selling"* (20 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"r_abronath_4_country"* is set
  - Trigger event [STH_abronath.213](https://www.stnewhorizons.org/ai/events/STH_abronath.213.md)

### Triggers events

- [Purchase a section of the Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.213.md) (`STH_abronath.213`)

### Flags set

`r_abronath_3_selling`

## Option 12 of 14: Sell Part 3 to \[r_abronath_5_country.GetName\].

Button text key: `STH_abronath.212.l`

### Requires

The option can only be picked if:

- **Not:** Global flag *"destroyed_r_abronath_3"* is set

### Shows if

The option is only shown if:

- Has Relic: Outer Abronath Piece
- Target "r abronath 5 country" exists

### Effects

- Set country flag *"r_abronath_3_selling"* (20 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"r_abronath_5_country"* is set
  - Trigger event [STH_abronath.213](https://www.stnewhorizons.org/ai/events/STH_abronath.213.md)

### Triggers events

- [Purchase a section of the Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.213.md) (`STH_abronath.213`)

### Flags set

`r_abronath_3_selling`

## Option 13 of 14: Revise the list.

Button text key: `STH_abronath.212.y`

### Effects

- Trigger event [STH_abronath.212](https://www.stnewhorizons.org/ai/events/STH_abronath.212.md) after 3 days

### Triggers events

- [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.212.md) (`STH_abronath.212`)

## Option 14 of 14: Cancel the sale.

Button text key: `STH_abronath.212.z`

## Triggered By (2)

Events that fire this event:

- [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.211.md) (`STH_abronath.211`) - via option 1 "Sell a section of the Abronath."
- [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.212.md) (`STH_abronath.212`) - via option 13 "Revise the list."

## Triggers (2)

Events this event fires:

- [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.212.md) (`STH_abronath.212`) - from option 13
- [Purchase a section of the Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.213.md) (`STH_abronath.213`) - from option 1, option 2, option 3, option 4, option 5, option 6, option 7, option 8, option 9, option 10, option 11, option 12

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.211.md) (`STH_abronath.211`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.211.md) (`STH_abronath.211`)
- depth 1: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.212.md) (`STH_abronath.212`) <- **this event**
- depth 1: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.216.md) (`STH_abronath.216`)
- depth 2: [Purchase a section of the Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.213.md) (`STH_abronath.213`)
- depth 2: [A bid for a section of Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.217.md) (`STH_abronath.217`)
- depth 3: [\[r_abronath_buy.GetName\] agree to purchase section](https://www.stnewhorizons.org/ai/events/STH_abronath.214.md) (`STH_abronath.214`)
- depth 3: [\[r_abronath_reject.GetName\] decline to purchase](https://www.stnewhorizons.org/ai/events/STH_abronath.215.md) (`STH_abronath.215`)
- depth 3: [Purchase complete](https://www.stnewhorizons.org/ai/events/STH_abronath.218.md) (`STH_abronath.218`)
- depth 3: [Offer rejected](https://www.stnewhorizons.org/ai/events/STH_abronath.219.md) (`STH_abronath.219`)

## Flags set by this event

`owns_r_abronath_1`, `owns_r_abronath_2`, `owns_r_abronath_3`, `r_abronath_1_country`, `r_abronath_1_selling`, `r_abronath_2_country`, `r_abronath_2_selling`, `r_abronath_3_country`, `r_abronath_3_selling`, `r_abronath_4_country`, `r_abronath_5_country`, `r_abronath_sellor`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
