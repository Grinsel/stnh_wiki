# Unsuccessful Diplomatic Mission

- **Type:** Event
- **ID:** `STH_federation_flavour.113`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.113](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.113)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** Unsuccessful Diplomatic Mission (text key `STH_federation_flavour.113.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_federationEarth` ([image](https://www.stnewhorizons.org/pictures/federationEarth.webp))
- **Source file:** `STH_federation_flavour_events.txt`

## Description

Concerning reports are being raised by \[diplomacy_leader.GetName\], despite a series of long conversations and diplomatic meets the Captain and their team were unable to add any momentum to the integration talks, and more concerning a number of new issues have now been raised.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"diplomacy_leader"*

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `STH_federation_flavour.113.a`

### Effects

- **The leader:**
  - -100 Add Experience
- **The owner:**
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: \[Target.GetAdjective\] Integration into the \[Owner.GetAdjective\]
    - Set Situation Locked: **no**
    - -75 Add Situation Progress

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
