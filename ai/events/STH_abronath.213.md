# Purchase a section of the Abronath

- **Type:** Event
- **ID:** `STH_abronath.213`
- **Listed in:** [Events > STH_abronath](https://www.stnewhorizons.org/ai/events/groups/sth-abronath.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_abronath&selectedEvent=STH_abronath.213](https://www.stnewhorizons.org/events.html?namespace=STH_abronath&selectedEvent=STH_abronath.213)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_abronath` (faction: generic, category: misc, 31 events)
- **Title:** Purchase a section of the Abronath (text key `STH_abronath.213.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_abronath_part` ([image](https://www.stnewhorizons.org/pictures/abronath_part.webp))
- **Source file:** `STH_abronath_event.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\], we have been approached by agents from \[r_abronath_sellor.GetName\] who wish to sell us a section of the Abronath for 50 bars of latinum and 5000 energy. The device is rumoured to have the potential to cause a devastating attack so we should choose carefully.

## Trigger Conditions

The event can only fire if:

- Country flag *"r_abronath_1_country"* is set OR Country flag *"r_abronath_2_country"* is set OR Country flag *"r_abronath_3_country"* is set OR Country flag *"r_abronath_4_country"* is set OR Country flag *"r_abronath_5_country"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"r_abronath_sellor"* is set
  - Remember this as target *"r_abronath_sellor"*

## Options (2)

1. Purchase the section.
2. Decline the offer.

## Option 1 of 2: Purchase the section.

Button text key: `STH_abronath.213.a`

### Requires

The option can only be picked if:

- **The owner:**
  - Has Energy Credits: Amount: more than 5000
  - Has Latinum: Amount: more than 50

### Effects

- Gain Energy Credits -5000, Latinum -50
- **Pick a random country:**
  - **Where:**
    - Country flag *"r_abronath_sellor"* is set
  - Trigger event [STH_abronath.214](https://www.stnewhorizons.org/ai/events/STH_abronath.214.md)
- Set country flag *"r_abronath_buy"* (10 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x2)** if
  - Has **Genocidal** ethic OR Has **Militarist** ethic OR Has **Fanatic Militarist** ethic OR Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic

### Triggers events

- [\[r_abronath_buy.GetName\] agree to purchase section](https://www.stnewhorizons.org/ai/events/STH_abronath.214.md) (`STH_abronath.214`)

### Flags set

`r_abronath_buy`

## Option 2 of 2: Decline the offer.

Button text key: `STH_abronath.213.b`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"r_abronath_sellor"* is set
  - Trigger event [STH_abronath.215](https://www.stnewhorizons.org/ai/events/STH_abronath.215.md)
- Set country flag *"r_abronath_buy"* (10 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x5)** if
  - **Any one of:**
    - Has **Pacifist** ethic
    - Has **Fanatic Egalitarian** ethic
    - Has **Egalitarian** ethic
    - Has **Xenophile** ethic
    - Has **Fanatic Xenophile** ethic
    - Country flag *"united_federation_of_planets"* is set

### Triggers events

- [\[r_abronath_reject.GetName\] decline to purchase](https://www.stnewhorizons.org/ai/events/STH_abronath.215.md) (`STH_abronath.215`)

### Flags set

`r_abronath_buy`

## Triggered By (1)

Events that fire this event:

- [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.212.md) (`STH_abronath.212`) - via option 1 "Sell Part 1 to \[r_abronath_2_country.GetName\].", option 2 "Sell Part 1 to \[r_abronath_3_country.GetName\].", option 3 "Sell Part 2 to \[r_abronath_1_country.GetName\].", option 4 "Sell Part 2 to \[r_abronath_3_country.GetName\].", option 5 "Sell Part 3 to \[r_abronath_1_country.GetName\].", option 6 "Sell Part 3 to \[r_abronath_2_country.GetName\].", option 7 "Sell Part 1 to \[r_abronath_4_country.GetName\].", option 8 "Sell Part 1 to \[r_abronath_5_country.GetName\].", option 9 "Sell Part 2 to \[r_abronath_4_country.GetName\].", option 10 "Sell Part 2 to \[r_abronath_5_country.GetName\].", option 11 "Sell Part 3 to \[r_abronath_4_country.GetName\].", option 12 "Sell Part 3 to \[r_abronath_5_country.GetName\]."

## Triggers (2)

Events this event fires:

- [\[r_abronath_buy.GetName\] agree to purchase section](https://www.stnewhorizons.org/ai/events/STH_abronath.214.md) (`STH_abronath.214`) - from option 1
- [\[r_abronath_reject.GetName\] decline to purchase](https://www.stnewhorizons.org/ai/events/STH_abronath.215.md) (`STH_abronath.215`) - from option 2

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.211.md) (`STH_abronath.211`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.211.md) (`STH_abronath.211`)
- depth 1: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.212.md) (`STH_abronath.212`)
- depth 1: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.216.md) (`STH_abronath.216`)
- depth 2: [Purchase a section of the Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.213.md) (`STH_abronath.213`) <- **this event**
- depth 2: [A bid for a section of Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.217.md) (`STH_abronath.217`)
- depth 3: [\[r_abronath_buy.GetName\] agree to purchase section](https://www.stnewhorizons.org/ai/events/STH_abronath.214.md) (`STH_abronath.214`)
- depth 3: [\[r_abronath_reject.GetName\] decline to purchase](https://www.stnewhorizons.org/ai/events/STH_abronath.215.md) (`STH_abronath.215`)
- depth 3: [Purchase complete](https://www.stnewhorizons.org/ai/events/STH_abronath.218.md) (`STH_abronath.218`)
- depth 3: [Offer rejected](https://www.stnewhorizons.org/ai/events/STH_abronath.219.md) (`STH_abronath.219`)

## Flags set by this event

`r_abronath_buy`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
