# \[r_abronath_reject.GetName\] decline to purchase

- **Type:** Event
- **ID:** `STH_abronath.215`
- **Listed in:** [Events > STH_abronath](https://www.stnewhorizons.org/ai/events/groups/sth-abronath.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_abronath&selectedEvent=STH_abronath.215](https://www.stnewhorizons.org/events.html?namespace=STH_abronath&selectedEvent=STH_abronath.215)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_abronath` (faction: generic, category: misc, 31 events)
- **Title:** \[r_abronath_reject.GetName\] decline to purchase (text key `STH_abronath.215.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_abronath_part` ([image](https://www.stnewhorizons.org/pictures/abronath_part.webp))
- **Source file:** `STH_abronath_event.txt`

## Description

After consideration \[r_abronath_reject.GetName\] have decline to take us up on the sale of our section of the Abronath device, it looks like we will have to find a new buyer.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"r_abronath_buy"* is set
  - Remember this as target *"r_abronath_reject"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggered By (1)

Events that fire this event:

- [Purchase a section of the Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.213.md) (`STH_abronath.213`) - via option 2 "Decline the offer."

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.211.md) (`STH_abronath.211`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.211.md) (`STH_abronath.211`)
- depth 1: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.212.md) (`STH_abronath.212`)
- depth 1: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.216.md) (`STH_abronath.216`)
- depth 2: [Purchase a section of the Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.213.md) (`STH_abronath.213`)
- depth 2: [A bid for a section of Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.217.md) (`STH_abronath.217`)
- depth 3: [\[r_abronath_buy.GetName\] agree to purchase section](https://www.stnewhorizons.org/ai/events/STH_abronath.214.md) (`STH_abronath.214`)
- depth 3: [\[r_abronath_reject.GetName\] decline to purchase](https://www.stnewhorizons.org/ai/events/STH_abronath.215.md) (`STH_abronath.215`) <- **this event**
- depth 3: [Purchase complete](https://www.stnewhorizons.org/ai/events/STH_abronath.218.md) (`STH_abronath.218`)
- depth 3: [Offer rejected](https://www.stnewhorizons.org/ai/events/STH_abronath.219.md) (`STH_abronath.219`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
