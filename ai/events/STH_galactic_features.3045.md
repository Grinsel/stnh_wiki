# History Repeats itself

- **Type:** Event
- **ID:** `STH_galactic_features.3045`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3045](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3045)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** History Repeats itself (text key `STH_galactic_features.3045.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_star_explodes` ([image](https://www.stnewhorizons.org/pictures/star_explodes.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

Despite all the team has been through, the sound of the torpedo launching from the pad roars out hurtling toward the sun, Soran might have been defeated but it has all been in vain. For what feels like an eternity the projectile heads upwards into the sky, before reaching its target.

The sun blinks out of existence, and the deadly shockwave will soon follow, knowing there will be no third chance \[veridian_ship_leader.GetName\] settles to face the end.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Generations Crash Selected
  - Remove All Buildings: **yes**
  - **Every Owned Pop Group:**
    - Kill Single Pop: **yes**
  - Change Pc: Broken Planet
  - **The star system:**
    - **Every System Planet:**
      - **If the following is true:**
        - Is Star: **yes**
      - **Then do:**
        - Change Pc: P-Type Anomaly
      - **If the following is true:**
        - Is Artificial Planet: **yes**
      - **Then do:**
        - Spawn Habitat Cracker Effect: **yes**
        - Change Pc: Ringworld
      - **Otherwise, if:**
        - Habitable Planet: **no**
        - Is Star: **no**
      - **Then do:**
        - **Randomly choose one of:**
          - **50:**
            - Change Pc: Shattered Planet
          - **50:**
            - Change Pc: Broken Planet
      - **Otherwise:**
        - **Randomly choose one of:**
          - **33:**
            - Change Pc: Shattered Planet
          - **33:**
            - Change Pc: Shattered Planet
          - **33:**
            - Change Pc: Broken Planet
    - **Every System Megastructure:**
      - Remove Megastructure: This
    - **Every Ship In System:**
      - Destroy Ship: THIS

## Options (1)

1. This is a disaster.

## Option 1 of 1: This is a disaster.

Button text key: `STH_galactic_features.3045.a`

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"veridian_ship_leader"* is set
  - **Kill leader:**
    - Show Notification: **yes**

## Triggered By (2)

Events that fire this event:

- [You could stay forever...](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3040.md) (`STH_galactic_features.3040`) - via option 1 "Remain in the embrace of the Nexus."
- [Sometimes it takes courage to try](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3042.md) (`STH_galactic_features.3042`) - via option 1 "Take the Doctor on together.", option 2 "Attempt to stop the Doctor."

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Duras Sisters Defeated](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3033.md) (`STH_galactic_features.3033`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Duras Sisters Defeated](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3033.md) (`STH_galactic_features.3033`)
- depth 1: [Time is the fire in which we burn](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3036.md) (`STH_galactic_features.3036`)
- depth 2: [So many things unfinished in our lives](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3037.md) (`STH_galactic_features.3037`)
- depth 3: [Time has no meaning there](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3038.md) (`STH_galactic_features.3038`)
- depth 4: [Time has no meaning there](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3039.md) (`STH_galactic_features.3039`)
- depth 5: [You could stay forever...](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3040.md) (`STH_galactic_features.3040`)
- depth 6: [History Repeats itself](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3045.md) (`STH_galactic_features.3045`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
