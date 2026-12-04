# High Aspirations

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.42`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.42](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.42)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** High Aspirations (text key `STH_MirrorUniverse_event.42.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_defiant_earth` ([image](https://www.stnewhorizons.org/pictures/defiant_earth.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

Although \[Root.GetLeaderName\] disobeyed direct orders by going straight to \[coalition_of_hope.Capital.GetName\] instead of taking the Defiant back to Earth to be studied, the Admiralty and even the \[terran_empire.GetRulerTitle\] are extremely pleased with the good results. \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] has been granted command of the Defiant and has been ordered to return to Earth to be officially congratulated and for the Defiant to be studied. \[Root.GetLeaderName\] feels that they have made far better decisions than the leadership of the \[terran_empire.GetName\] and Imperial Starfleet Command.

With the power of the Defiant and the backing of the other fleet commanders, \[Root.GetLeaderName\] could return to Earth and become the next ruler of the \[terran_empire.GetName\]...

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "coalition of hope":**
  - **Every Controlled Fleet:**
    - Destroy Fleet: This
  - **For every owned planet:**
    - **Random Owned Pop Group:**
      - **Where:**
        - **Not:** Is the same species as The root scope -> The owner
      - Kill Single Pop: **yes**
    - **Create Pop Group:**
      - Species: Root.Owner
    - Transfer ownership to: The root scope -> The owner

## Options (2)

1. Follow orders...
2. Take over the Empire!

## Option 1 of 2: Follow orders...

Button text key: `STH_MirrorUniverse_event.42.a`

### Effects

- **The owner:**
  - **Enable special project:**
    - Name: Study the Defiant
    - Location: Event Target:Terran Empire.Capital Scope

## Option 2 of 2: Take over the Empire!

Button text key: `STH_MirrorUniverse_event.42.b`

### Effects

- **The owner:**
  - **Enable special project:**
    - Name: Take over the Empire
    - Location: Event Target:Terran Empire.Capital Scope

## Triggered By (1)

Events that fire this event:

- [Rebellion Crushed](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.41.md) (`STH_MirrorUniverse_event.41`) - via option 1 "Victory is ours!"

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Rebellion Crushed](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.41.md) (`STH_MirrorUniverse_event.41`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Rebellion Crushed](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.41.md) (`STH_MirrorUniverse_event.41`)
- depth 1: [High Aspirations](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.42.md) (`STH_MirrorUniverse_event.42`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
