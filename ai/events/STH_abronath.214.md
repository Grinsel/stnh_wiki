# \[r_abronath_buy.GetName\] agree to purchase section

- **Type:** Event
- **ID:** `STH_abronath.214`
- **Listed in:** [Events > STH_abronath](https://www.stnewhorizons.org/ai/events/groups/sth-abronath.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_abronath&selectedEvent=STH_abronath.214](https://www.stnewhorizons.org/events.html?namespace=STH_abronath&selectedEvent=STH_abronath.214)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_abronath` (faction: generic, category: misc, 31 events)
- **Title:** \[r_abronath_buy.GetName\] agree to purchase section (text key `STH_abronath.214.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_abronath_part` ([image](https://www.stnewhorizons.org/pictures/abronath_part.webp))
- **Source file:** `STH_abronath_event.txt`

## Description

After consideration \[r_abronath_buy.GetName\] have agreed to our terms and will purchase our piece of the Abronath device. The funds will be transferred over shortly.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"r_abronath_buy"* is set
  - Remember this as target *"r_abronath_buy"*

## Options (1)

1. Complete the sale.

## Option 1 of 1: Complete the sale.

Button text key: `STH_abronath.214.a`

### Effects

- Large Profit Bundle: **yes**
- **If the following is true:**
  - Country flag *"r_abronath_1_selling"* is set
- **Then do:**
  - **Transfer Relic:**
    - Target Country: Root.Owner
    - Country: Event Target:R Abronath Buy
    - Relic: Inner Abronath Piece
- **If the following is true:**
  - Country flag *"r_abronath_2_selling"* is set
- **Then do:**
  - **Transfer Relic:**
    - Target Country: Root.Owner
    - Country: Event Target:R Abronath Buy
    - Relic: Middle Abronath Piece
- **If the following is true:**
  - Country flag *"r_abronath_3_selling"* is set
- **Then do:**
  - **Transfer Relic:**
    - Target Country: Root.Owner
    - Country: Event Target:R Abronath Buy
    - Relic: Outer Abronath Piece

## Triggered By (1)

Events that fire this event:

- [Purchase a section of the Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.213.md) (`STH_abronath.213`) - via option 1 "Purchase the section."

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.211.md) (`STH_abronath.211`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.211.md) (`STH_abronath.211`)
- depth 1: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.212.md) (`STH_abronath.212`)
- depth 1: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.216.md) (`STH_abronath.216`)
- depth 2: [Purchase a section of the Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.213.md) (`STH_abronath.213`)
- depth 2: [A bid for a section of Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.217.md) (`STH_abronath.217`)
- depth 3: [\[r_abronath_buy.GetName\] agree to purchase section](https://www.stnewhorizons.org/ai/events/STH_abronath.214.md) (`STH_abronath.214`) <- **this event**
- depth 3: [\[r_abronath_reject.GetName\] decline to purchase](https://www.stnewhorizons.org/ai/events/STH_abronath.215.md) (`STH_abronath.215`)
- depth 3: [Purchase complete](https://www.stnewhorizons.org/ai/events/STH_abronath.218.md) (`STH_abronath.218`)
- depth 3: [Offer rejected](https://www.stnewhorizons.org/ai/events/STH_abronath.219.md) (`STH_abronath.219`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
