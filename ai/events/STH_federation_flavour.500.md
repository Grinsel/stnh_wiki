# Anbo-jytsu

- **Type:** Event
- **ID:** `STH_federation_flavour.500`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.500](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.500)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** Anbo-jytsu (text key `STH_federation_flavour.500.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_anboJytsu1` ([image](https://www.stnewhorizons.org/pictures/anboJytsu1.webp))
- **Source file:** `STH_federation_flavour_events.txt`

## Description

\[Root.Owner.GetCaptainTitle\] \[Root.Leader.GetName\] has risen rapidly in the fleet Anbo-jytsu championship league tables, and now prepares to face the current champion \[anboJytsuChampion.GetName\].

Anbo-jytsu, regarded by many as the ultimate form of \[Root.Leader.Species.GetName\] martial arts, is at the same time seen by some as a foolishly dangerous pastime.

Taking place in a circular arena where two opponents compete against each other, both competitors wear light protective armor and a helmet which effectively blinds the participants. A staff is used as a weapon, with a proximity sensor on one end and a small spherical cushion on the other.

## Trigger Conditions

The event can only fire if:

- Is In Combat: **no**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"hadAnboJytsuCountry"* (14400 days)
  - **Create a new leader:**
    - Class: Commander
    - Species: Owner Species
    - Name:
    - +1 Skill
- **The newly created leader:**
  - Remember this as target *"anboJytsuChampion"*
  - Exile leader as: anboJytsuChampion

## Options (2)

1. Understood.
2. Now is not the time for this competition.

## Option 1 of 2: Understood.

Button text key: `STH_federation_flavour.500.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **60:**
      - Trigger event [STH_federation_flavour.501](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.501.md) after 7 days
    - **40:**
      - Trigger event [STH_federation_flavour.502](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.502.md) after 7 days

### Triggers events

- [Anbo-jytsu](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.501.md) (`STH_federation_flavour.501`)
- [Anbo-jytsu](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.502.md) (`STH_federation_flavour.502`)

## Option 2 of 2: Now is not the time for this competition.

Button text key: `STH_federation_flavour.500.b`

### Effects

- **The owner:**
  - Set country flag *"hadAnboJytsu_cooldown"* (4000 days)

### Flags set

`hadAnboJytsu_cooldown`

## Triggered By (1)

Events that fire this event:

- [`STH_federation_flavour.503`](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.503.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Anbo-jytsu](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.501.md) (`STH_federation_flavour.501`) - from option 1
- [Anbo-jytsu](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.502.md) (`STH_federation_flavour.502`) - from option 1

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_federation_flavour.503`](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.503.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_federation_flavour.503`](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.503.md)
- depth 1: [Anbo-jytsu](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.500.md) (`STH_federation_flavour.500`) <- **this event**
- depth 2: [Anbo-jytsu](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.501.md) (`STH_federation_flavour.501`)
- depth 2: [Anbo-jytsu](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.502.md) (`STH_federation_flavour.502`)

## Flags set by this event

`hadAnboJytsu_cooldown`, `hadAnboJytsuCountry`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
