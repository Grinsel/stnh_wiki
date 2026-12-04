# Rebuild the Abronath

- **Type:** Event
- **ID:** `STH_abronath.101`
- **Listed in:** [Events > STH_abronath](https://www.stnewhorizons.org/ai/events/groups/sth-abronath.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_abronath&selectedEvent=STH_abronath.101](https://www.stnewhorizons.org/events.html?namespace=STH_abronath&selectedEvent=STH_abronath.101)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_abronath` (faction: generic, category: misc, 31 events)
- **Title:** Rebuild the Abronath (text key `STH_abronath.101.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_abronath_arming` ([image](https://www.stnewhorizons.org/pictures/abronath_arming.webp))
- **Source file:** `STH_abronath_event.txt`

## Description

Our archaeologists and scientists are working together to piece together the mysteries of the Abronath. Due to the dangers involved, a quarantined site has been made ready for the reconstruction project of the Abronath on \[Root.Capital.GetName\].

Unlocking the full potential of the Abronath may take many years.

## Options (2)

1. Give me regular updates.
2. Destroy the Abronath and learn what we can.

## Option 1 of 2: Give me regular updates.

Button text key: `STH_abronath.101.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_abronath.110](https://www.stnewhorizons.org/ai/events/STH_abronath.110.md) after 350 days
  - **Pick a random owned planet:**
    - **Where:**
      - Is the capital world
    - **The planet:**
      - Set Carrier Flag: Abronath Construction

### Triggers events

- [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.110.md) (`STH_abronath.110`)

## Option 2 of 2: Destroy the Abronath and learn what we can.

Button text key: `STH_abronath.101.b`

### Effects

- Remove Relic: Inner Abronath Piece
- Remove Relic: Middle Abronath Piece
- Remove Relic: Outer Abronath Piece

## Triggers (1)

Events this event fires:

- [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.110.md) (`STH_abronath.110`) - from option 1

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Rebuild the Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.101.md) (`STH_abronath.101`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Rebuild the Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.101.md) (`STH_abronath.101`) <- **this event**
- depth 1: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.110.md) (`STH_abronath.110`)
- depth 2: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.111.md) (`STH_abronath.111`)
- depth 3: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.112.md) (`STH_abronath.112`)
- depth 4: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.113.md) (`STH_abronath.113`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
