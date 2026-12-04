# Fleet Operations Failed

- **Type:** Event
- **ID:** `STH_federation_flavour.110`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.110](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.110)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** Fleet Operations Failed (text key `STH_federation_flavour.110.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_federation_fleet` ([image](https://www.stnewhorizons.org/pictures/federation_fleet.webp))
- **Source file:** `STH_federation_flavour_events.txt`

## Description

Despite a good display of our fleet capabilities \[diplomacy_leader.GetName\] could not convince our integration target of the abilities of Starfleet, it's unclear if they saw the display as too aggressive or not going far enough to protect them, but it has set back the integration process.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"diplomacy_leader"*

## Options (1)

1. A disappointing outcome.

## Option 1 of 1: A disappointing outcome.

Button text key: `STH_federation_flavour.110.a`

### Effects

- **The owner:**
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: \[Target.GetAdjective\] Integration into the \[Owner.GetAdjective\]
    - Set Situation Locked: **no**
    - -75 Add Situation Progress

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
