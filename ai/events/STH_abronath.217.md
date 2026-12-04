# A bid for a section of Abronath

- **Type:** Event
- **ID:** `STH_abronath.217`
- **Listed in:** [Events > STH_abronath](https://www.stnewhorizons.org/ai/events/groups/sth-abronath.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_abronath&selectedEvent=STH_abronath.217](https://www.stnewhorizons.org/events.html?namespace=STH_abronath&selectedEvent=STH_abronath.217)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_abronath` (faction: generic, category: misc, 31 events)
- **Title:** A bid for a section of Abronath (text key `STH_abronath.217.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_abronath_part` ([image](https://www.stnewhorizons.org/pictures/abronath_part.webp))
- **Source file:** `STH_abronath_event.txt`

## Description

\[r_abronath_buy.GetName\] have made us an offer for our section of the Abronath device. They would be willing to pay 50 bars of latinum and 5000 energy for this relic.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"r_abronath_buy"* is set
  - Remember this as target *"r_abronath_buy"*
- **If the following is true:**
  - **For any country where:**
    - Country flag *"r_abronath_1_buying"* is set
- **Then do:**
  - Remember this as target *"owns_r_abronath_1"*
- **If the following is true:**
  - **For any country where:**
    - Country flag *"r_abronath_2_buying"* is set
- **Then do:**
  - Remember this as target *"owns_r_abronath_2"*
- **If the following is true:**
  - **For any country where:**
    - Country flag *"r_abronath_3_buying"* is set
- **Then do:**
  - Remember this as target *"owns_r_abronath_3"*

## Options (2)

1. Sell.
2. Reject the offer.

## Option 1 of 2: Sell.

Button text key: `STH_abronath.217.a`

### Effects

- Large Profit Bundle: **yes**
- **If the following is true:**
  - **For any country where:**
    - Country flag *"r_abronath_1_buying"* is set
- **Then do:**
  - **Transfer Relic:**
    - Target Country: Event Target:R Abronath 1 Buying
    - Country: Event Target:R Abronath Buy
    - Relic: Inner Abronath Piece
- **If the following is true:**
  - **For any country where:**
    - Country flag *"r_abronath_2_buying"* is set
- **Then do:**
  - **Transfer Relic:**
    - Target Country: Event Target:R Abronath 2 Buying
    - Country: Event Target:R Abronath Buy
    - Relic: Middle Abronath Piece
- **If the following is true:**
  - **For any country where:**
    - Country flag *"r_abronath_2_buying"* is set
- **Then do:**
  - **Transfer Relic:**
    - Target Country: Event Target:R Abronath 3 Buying
    - Country: Event Target:R Abronath Buy
    - Relic: Outer Abronath Piece
- **Pick a random country:**
  - **Where:**
    - Country flag *"r_abronath_buyer"* is set
  - Trigger event [STH_abronath.218](https://www.stnewhorizons.org/ai/events/STH_abronath.218.md) after 5 days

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

- [Purchase complete](https://www.stnewhorizons.org/ai/events/STH_abronath.218.md) (`STH_abronath.218`)

## Option 2 of 2: Reject the offer.

Button text key: `STH_abronath.217.b`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"r_abronath_buyer"* is set
  - Trigger event [STH_abronath.219](https://www.stnewhorizons.org/ai/events/STH_abronath.219.md) after 5 days
- Set country flag *"r_abronath_sell"* (10 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x5)** if
  - Has **Genocidal** ethic OR Has **Militarist** ethic OR Has **Fanatic Militarist** ethic OR Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic

### Triggers events

- [Offer rejected](https://www.stnewhorizons.org/ai/events/STH_abronath.219.md) (`STH_abronath.219`)

### Flags set

`r_abronath_sell`

## Triggered By (1)

Events that fire this event:

- [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.216.md) (`STH_abronath.216`) - via option 1 "Buy section one.", option 2 "Buy section two.", option 3 "Buy section three."

## Triggers (2)

Events this event fires:

- [Purchase complete](https://www.stnewhorizons.org/ai/events/STH_abronath.218.md) (`STH_abronath.218`) - from option 1
- [Offer rejected](https://www.stnewhorizons.org/ai/events/STH_abronath.219.md) (`STH_abronath.219`) - from option 2

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.211.md) (`STH_abronath.211`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.211.md) (`STH_abronath.211`)
- depth 1: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.212.md) (`STH_abronath.212`)
- depth 1: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.216.md) (`STH_abronath.216`)
- depth 2: [Purchase a section of the Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.213.md) (`STH_abronath.213`)
- depth 2: [A bid for a section of Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.217.md) (`STH_abronath.217`) <- **this event**
- depth 3: [\[r_abronath_buy.GetName\] agree to purchase section](https://www.stnewhorizons.org/ai/events/STH_abronath.214.md) (`STH_abronath.214`)
- depth 3: [\[r_abronath_reject.GetName\] decline to purchase](https://www.stnewhorizons.org/ai/events/STH_abronath.215.md) (`STH_abronath.215`)
- depth 3: [Purchase complete](https://www.stnewhorizons.org/ai/events/STH_abronath.218.md) (`STH_abronath.218`)
- depth 3: [Offer rejected](https://www.stnewhorizons.org/ai/events/STH_abronath.219.md) (`STH_abronath.219`)

## Flags set by this event

`r_abronath_sell`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
