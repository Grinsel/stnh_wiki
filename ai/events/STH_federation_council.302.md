# Resource Convoy Arrives

- **Type:** Event
- **ID:** `STH_federation_council.302`
- **Listed in:** [Events > STH_federation_council](https://www.stnewhorizons.org/ai/events/groups/sth-federation-council.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.302](https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.302)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_council` (faction: federation, category: misc, 38 events)
- **Title:** Resource Convoy Arrives (text key `STH_federation_council.302.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `starfleettng_room` ([image](https://www.stnewhorizons.org/pictures/starfleettng_room.webp))
- **Source file:** `STH_federation_council_mechanics.txt`

## Description (5 variants)

The event text has 5 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 5

We have successfully delivered the energy cells to \[subject_in_need.capital_scope.GetName\] and the teams have begun working on providing assistance to their infrastructure to help them help themselves.

## Description variant 2 of 5

We have successfully delivered the package of minerals to \[subject_in_need.capital_scope.GetName\] and the teams have begun working on improving the mining facilities on the planet to aid \[subject_in_need.GetName\] in the future.

Additional our engineers have installed a new Matter Fabricator at their capital.

## Description variant 3 of 5

We have successfully provided the delivery Food to \[subject_in_need.capital_scope.GetName\] and the teams have worked on the fields providing tools and crops to aid them in future harvests.

The new farm will provide food for future generations.

## Description variant 4 of 5

We have successfully delivered the agreed Alloys to \[subject_in_need.capital_scope.GetName\] and the teams have begun working on providing assistance to their infrastructure to help them help themselves.

## Description variant 5 of 5

We have successfully delivered the agreed Dilithium Crystals to \[subject_in_need.capital_scope.GetName\] and the teams have begun working on a new synthetic Dilithium manufacturing facility to aid in their navy production capacity.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"delivering_aid_leader"* is set
  - Remember this as target *"delivering_aid_leader"*
- **Random Subject:**
  - **Where:**
    - Country flag *"subject_in_need"* is set
  - Remember this as target *"subject_in_need"*

## Options (1)

1. A successful convoy run.

## Option 1 of 1: A successful convoy run.

Button text key: `STH_federation_council.302.a`

### Effects

- **Target "subject in need":**
  - **Add Trust:**
    - Who: Root
    - `amount = 150`
  - **Random Agreement:**
    - **Where:**
      - **The owner:**
        - Is the same as The root scope
      - **Target:**
        - Is the same as Target "subject in need"
    - +80 Add Loyalty
- **If the following is true:**
  - **Target "subject in need":**
    - Country flag *"overlord_sending_alloys"* is set
- **Then do:**
  - **Target "subject in need":**
    - Colossal Fixed Alloys Reward: **yes**
    - Apply modifier **"Alloy Aid Package"** for 3600 days
    - **The capital planet:**
      - **If the following is true:**
        - Free Building Slots: more than 1
      - **Then do:**
        - Build: **Alloy Foundries**
- **If the following is true:**
  - **Target "subject in need":**
    - Country flag *"overlord_sending_food"* is set
- **Then do:**
  - **Target "subject in need":**
    - Massive Fixed Food Reward: **yes**
    - Apply modifier **"Food Aid Package"** for 3600 days
    - **The capital planet:**
      - **If the following is true:**
        - Free Building Slots: more than 1
      - **Then do:**
        - Build: **Large-Scale Hydroponic Fields**
- **If the following is true:**
  - **Target "subject in need":**
    - Country flag *"overlord_sending_dilithium"* is set
- **Then do:**
  - **Target "subject in need":**
    - Massive Fixed Dilithium Reward: **yes**
    - Apply modifier **"Dilithium Aid Package"** for 3600 days
    - **The capital planet:**
      - **If the following is true:**
        - Free Building Slots: more than 1
      - **Then do:**
        - Build: **Primitive Synthetic Dilithium Manufactury**
- **If the following is true:**
  - **Target "subject in need":**
    - Country flag *"overlord_sending_minerals"* is set
- **Then do:**
  - **Target "subject in need":**
    - Colossal Fixed Minerals Reward: **yes**
    - Apply modifier **"Minerals Aid Package"** for 3600 days
    - **The capital planet:**
      - **If the following is true:**
        - Free Building Slots: more than 1
      - **Then do:**
        - Build: **Matter Fabricator**
- **If the following is true:**
  - **Target "subject in need":**
    - Country flag *"overlord_sending_energy"* is set
- **Then do:**
  - **Target "subject in need":**
    - Colossal Fixed Energy Reward: **yes**
    - Apply modifier **"Energy Aid Package"** for 3600 days
    - **The capital planet:**
      - **If the following is true:**
        - Free Building Slots: more than 1
      - **Then do:**
        - Build: **Fusion Reactors**

## Triggered By (1)

Events that fire this event:

- [`STH_federation_council.305`](https://www.stnewhorizons.org/ai/events/STH_federation_council.305.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_federation_council.305`](https://www.stnewhorizons.org/ai/events/STH_federation_council.305.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_federation_council.305`](https://www.stnewhorizons.org/ai/events/STH_federation_council.305.md)
- depth 1: [Resource Convoy Arrives](https://www.stnewhorizons.org/ai/events/STH_federation_council.302.md) (`STH_federation_council.302`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
