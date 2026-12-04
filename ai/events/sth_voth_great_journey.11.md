# sth_voth_great_journey.11

- **Type:** Event
- **ID:** `sth_voth_great_journey.11`
- **Listed in:** [Events > sth_voth_great_journey](https://www.stnewhorizons.org/ai/events/groups/sth-voth-great-journey.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_voth_great_journey&selectedEvent=sth_voth_great_journey.11](https://www.stnewhorizons.org/events.html?namespace=sth_voth_great_journey&selectedEvent=sth_voth_great_journey.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_voth_great_journey` (faction: generic, category: misc, 13 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_voth_nomad_events.txt`

## Trigger Conditions

The event can only fire if:

- Has origin **The Great Journey**
- Is Nomadic: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - The capital planet exists
  - **The capital planet:**
    - Is a colony
  - **None of the following:**
    - **For any owned ship where:**
      - Is Arkship Ship: **yes**
- **Then do:**
  - *Log: "VOTH DEBUG: about to create Voth Arkship"*
  - *Log: "VOTH DEBUG: synchronizing Voth start techs before arkship design refresh"*
  - Add Appropriate Start Techs: **yes**
  - **Give Technology:**
    - Tech: Warp Travel
    - Message: **no**
  - **Give Technology:**
    - Tech: Civilian Arkships
    - Message: **no**
  - **Give Technology:**
    - Tech: Scientific Arkships
    - Message: **no**
  - **Give Technology:**
    - Tech: Waystations
    - Message: **no**
  - Ensure Voth Great Journey Arkship Tech Access Effect: **yes**
  - Refresh Auto Generated Ship Designs: **yes**
  - **The capital planet:**
    - Remember this as target *"sth_voth_gj_embark_colony"*
    - **The planet:**
      - Remember this as target *"sth_voth_gj_embark_planet"*
  - **Create a new fleet:**
    - **Effect:**
      - Transfer ownership to: The previous scope
      - Set Location: Event Target:Sth Voth Gj Embark Planet
      - **Create a new ship:**
        - Create Colony: **no**
        - Name: City Ship
        - Random Existing Design: Civilian Arkship I
        - **Effect:**
          - Remember this as target *"embarking_arkship"*
          - Home Arkship Initial Setup: **yes**
          - Set Graphical Culture: Voth 01
      - Rename to **"City Ship"**
      - Set fleet flag *"voth_city_ship_fleet"*
  - **If the following is true:**
    - Target "embarking arkship" exists
  - **Then do:**
    - **Target "embarking arkship":**
      - Set Graphical Culture: Voth 01
      - Rename to **"City Ship"**
      - **The fleet:**
        - Rename to **"City Ship"**
        - Set fleet flag *"voth_city_ship_fleet"*
    - **Embark Planet Effect:**
      - EMBARKING PLANET: Event Target:Sth Voth Gj Embark Colony
      - NEW ARKSHIP: Event Target:Embarking Arkship
    - **If the following is true:**
      - Has Existing Ship Design: Logistic Ship
      - **None of the following:**
        - **For any owned ship where:**
          - Ship size is **Logistic Ship**
    - **Then do:**
      - *Log: "VOTH DEBUG: about to create Voth logistic ship"*
      - **Create a new fleet:**
        - **Effect:**
          - Transfer ownership to: The previous scope
          - **Create a new ship:**
            - Name:
            - Random Existing Design: Logistic Ship
            - Graphical Culture: Voth 01
          - Set Fleet Stance: Evasive
          - **Set Location:**
            - **Target:** event_target:sth_voth_gj_embark_planet
            - +10 Distance
            - +200 Angle
      - *Log: "VOTH DEBUG: finished Voth logistic ship creation block"*
    - **Otherwise:**
      - *Log: "VOTH DEBUG: nomads_constructor design missing or already present"*
  - **Otherwise:**
    - *Log: "VOTH DEBUG: Voth Arkship creation did not produce embarking_arkship"*
  - *Log: "VOTH DEBUG: finished Voth Arkship creation block"*
- **If the following is true:**
  - The capital planet exists
  - **The capital planet:**
    - Planet class is **Arkship**
    - Is a colony
    - **Any Owned Pop Group:**
      - Pop Group Size: more than 0
  - **For any owned ship where:**
    - Is Arkship Ship: **yes**
  - **Any Owned Colony:**
    - **Not:** Planet class is **Arkship**
    - **The planet:**
      - Has Carrier Flag: Voth Great Journey Start Anchor
- **Then do:**
  - *Log: "VOTH DEBUG: removing temporary Voth start anchor"*
  - **Every Owned Colony:**
    - **Where:**
      - **Not:** Planet class is **Arkship**
      - **The planet:**
        - Has Carrier Flag: Voth Great Journey Start Anchor
    - Remove planet: yes
- Ensure Voth Nomad Species Rights: **yes**
- Trigger event [sth_voth_great_journey.12](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.12.md) after 3 days
- Trigger event [sth_voth_great_journey.13](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.13.md) after 90 days

## Triggered By (1)

Events that fire this event:

- [`sth_voth_great_journey.20`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.20.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [`sth_voth_great_journey.12`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.12.md) - from the event's own effects (not a specific option)
- [`sth_voth_great_journey.13`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.13.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 12.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)
- depth 10: [`sth_voth_great_journey.19`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.19.md)
- depth 11: [`sth_voth_great_journey.12`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.12.md)
- depth 12: [`sth_voth_great_journey.11`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.11.md) <- **this event**

## Flags set by this event

`voth_city_ship_fleet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
