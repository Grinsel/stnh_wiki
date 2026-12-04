# \[rogue_klingon_house.GetName\] has betrayed the Empire

- **Type:** Event
- **ID:** `STH_klingon_houses.381`
- **Listed in:** [Events > STH_klingon_houses](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-houses.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.381](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.381)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_houses` (faction: klingon, category: misc, 88 events)
- **Title:** \[rogue_klingon_house.GetName\] has betrayed the Empire (text key `STH_klingon_houses.381.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_qoNos` ([image](https://www.stnewhorizons.org/pictures/qoNos.webp))
- **Source file:** `STH_klingon_houses.txt`

## Description

The dishonourable petaQ of \[rogue_klingon_house.GetName\] have betrayed the Empire and declared themselves a rogue faction. This act of dishonour just as the Empire goes to war will not be tolerated.

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"rogue_klingon_house"* is set
  - Remember this as target *"rogue_klingon_house"*

## Options (1)

1. They will pay dearly.

## Option 1 of 1: They will pay dearly.

Button text key: `STH_klingon_houses.381.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"rogue_klingon_house"* is set
  - Set Country Type: Pirate
  - Become hostile towards The root scope
  - **Set Faction Hostility:**
    - Become hostile towards yes

## Triggered By (1)

Events that fire this event:

- [`STH_klingon_houses.380`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.380.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_klingon_houses.380`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.380.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_houses.380`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.380.md)
- depth 1: [\[rogue_klingon_house.GetName\] has betrayed the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.381.md) (`STH_klingon_houses.381`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
