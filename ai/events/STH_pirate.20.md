# STH_pirate.20

- **Type:** Event
- **ID:** `STH_pirate.20`
- **Listed in:** [Events > STH_pirate](groups/sth-pirate.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_pirate&selectedEvent=STH_pirate.20](https://www.stnewhorizons.org/events.html?namespace=STH_pirate&selectedEvent=STH_pirate.20)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_pirate` (faction: generic, category: misc, 17 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_pirate_events.txt`

## Trigger Conditions

The event can only fire if:

- Is Raiding Country: **yes**
- Years passed: more than 50
- Known empires: more than 2
- **Not:** Country flag *"raiding_country_cooldown"* is set
- **For any relation where:**
  - **Not:** Country flag *"raiding_country_target_cooldown"* is set
  - Is Minor Country: **no**
  - Owned planets: more than 2

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Is Raiding Country: **yes**
    - Known empires: more than 2
    - **Not:** Country flag *"raiding_country_cooldown"* is set
    - **For any relation where:**
      - **Not:** Country flag *"raiding_country_target_cooldown"* is set
      - Is Minor Country: **no**
      - Owned planets: more than 2
  - Trigger event [STH_pirate.21](STH_pirate.21.md) after 30 days (random delay up to 10 days)

## Triggers (1)

Events this event fires:

- [Our raiders grow restless](STH_pirate.21.md) (`STH_pirate.21`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`STH_pirate.20`](STH_pirate.20.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_pirate.20`](STH_pirate.20.md) <- **this event**
- depth 1: [Our raiders grow restless](STH_pirate.21.md) (`STH_pirate.21`)
- depth 2: [Raiders Detected approaching \[raiding_target_planet.GetName\]](STH_pirate.22.md) (`STH_pirate.22`)
- depth 3: [Raid Target Surrenders](STH_pirate.23.md) (`STH_pirate.23`)
- depth 3: [Raid Target willing to fight](STH_pirate.24.md) (`STH_pirate.24`)
- depth 3: [System under raiding attack](STH_pirate.25.md) (`STH_pirate.25`)

---

[Events index](index.md) | [All areas](../index.md)
