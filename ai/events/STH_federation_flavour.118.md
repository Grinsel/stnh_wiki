# The Great House Fleets

- **Type:** Event
- **ID:** `STH_federation_flavour.118`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.118](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.118)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** The Great House Fleets (text key `STH_federation_flavour.118.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_klingonTNG` ([image](https://www.stnewhorizons.org/pictures/klingonTNG+Era.webp))
- **Source file:** `STH_federation_flavour_events.txt`

## Description

As per the agreement in the Integration of the Klingon Empire process, the Great House military assets have now been transferred to Starfleet control.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"accessionOwner"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- **The leader:**
  - -100 Add Experience
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - **Every Subject:**
    - **Where:**
      - Country type is **Great House**
    - **Every Owned Ship:**
      - **Where:**
        - Ship class is **Military Ship**
      - **The fleet:**
        - Transfer ownership to: Target "accessionOwner"

## Triggered By (1)

Events that fire this event:

- [The Great Houses](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.117.md) (`STH_federation_flavour.117`) - via option 1 "Agree to the transfer."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [The Great Houses](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.117.md) (`STH_federation_flavour.117`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Great Houses](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.117.md) (`STH_federation_flavour.117`)
- depth 1: [The Great House Fleets](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.118.md) (`STH_federation_flavour.118`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
