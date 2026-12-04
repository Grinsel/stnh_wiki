# Purchase complete

- **Type:** Event
- **ID:** `STH_abronath.218`
- **Listed in:** [Events > STH_abronath](https://www.stnewhorizons.org/ai/events/groups/sth-abronath.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_abronath&selectedEvent=STH_abronath.218](https://www.stnewhorizons.org/events.html?namespace=STH_abronath&selectedEvent=STH_abronath.218)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_abronath` (faction: generic, category: misc, 31 events)
- **Title:** Purchase complete (text key `STH_abronath.218.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_abronath_part` ([image](https://www.stnewhorizons.org/pictures/abronath_part.webp))
- **Source file:** `STH_abronath_event.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\], we have been completed the purchase of one of the missing sections of the Abronath device, bringing us that much closer to being able to use this mysterious piece of technology.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"r_abronath_1_buying"* is set
- **Then do:**
  - Remember this as target *"purchased_abronath_1"*
  - Set country flag *"purchased_abronath_1"* (10 days)
- **If the following is true:**
  - Country flag *"r_abronath_2_buying"* is set
- **Then do:**
  - Remember this as target *"purchased_abronath_2"*
  - Set country flag *"purchased_abronath_2"* (10 days)
- **If the following is true:**
  - Country flag *"r_abronath_3_buying"* is set
- **Then do:**
  - Remember this as target *"purchased_abronath_3"*
  - Set country flag *"purchased_abronath_3"* (10 days)

## Options (1)

1. Fantastic work.

## Option 1 of 1: Fantastic work.

Button text key: `STH_abronath.218.a`

### Effects

- Gain Energy Credits -5000, Latinum -50

## Triggered By (1)

Events that fire this event:

- [A bid for a section of Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.217.md) (`STH_abronath.217`) - via option 1 "Sell."

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.211.md) (`STH_abronath.211`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.211.md) (`STH_abronath.211`)
- depth 1: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.212.md) (`STH_abronath.212`)
- depth 1: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.216.md) (`STH_abronath.216`)
- depth 2: [Purchase a section of the Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.213.md) (`STH_abronath.213`)
- depth 2: [A bid for a section of Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.217.md) (`STH_abronath.217`)
- depth 3: [\[r_abronath_buy.GetName\] agree to purchase section](https://www.stnewhorizons.org/ai/events/STH_abronath.214.md) (`STH_abronath.214`)
- depth 3: [\[r_abronath_reject.GetName\] decline to purchase](https://www.stnewhorizons.org/ai/events/STH_abronath.215.md) (`STH_abronath.215`)
- depth 3: [Purchase complete](https://www.stnewhorizons.org/ai/events/STH_abronath.218.md) (`STH_abronath.218`) <- **this event**
- depth 3: [Offer rejected](https://www.stnewhorizons.org/ai/events/STH_abronath.219.md) (`STH_abronath.219`)

## Flags set by this event

`purchased_abronath_1`, `purchased_abronath_2`, `purchased_abronath_3`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
