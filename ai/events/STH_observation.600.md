# Federation Membership

- **Type:** Event
- **ID:** `STH_observation.600`
- **Listed in:** [Events > STH_observation](https://www.stnewhorizons.org/ai/events/groups/sth-observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_observation&selectedEvent=STH_observation.600](https://www.stnewhorizons.org/events.html?namespace=STH_observation&selectedEvent=STH_observation.600)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_observation` (faction: generic, category: misc, 12 events)
- **Title:** Federation Membership (text key `STH_observation.600.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_federationFlag` ([image](https://www.stnewhorizons.org/pictures/federationFlag.webp))
- **Source file:** `STH_observation_events.txt`

## Description

Our diplomats on \[From.GetName\] have spent years extolling the virtues of the Federation, and preparing the insular \[primitive_country.GetSpeciesNamePlural\] people for Federation Membership, and today is the day of the signing ceremony. After the ceremony they will become a fully fledged member of the \[Root.GetName\], a momentous occasion.

Whilst being a full member of the \[Root.GetName\], they will handle their own worldly affairs.

## Trigger Conditions

The event can only fire if:

- Is player-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROM -> The capital planet:**
  - **Observation Outpost Owner:**
    - Set country flag *"recent_enlightenment_timed"* (7200 days)
  - **Observation Outpost:**
    - Dismantle: **yes**
  - **The owner:**
    - Remember this as target *"primitive_country"*
  - **The star system:**
    - **If the following is true:**
      - The owner exists
      - **The owner:**
        - Is the same as The root scope
    - **Then do:**
      - **Starbase:**
        - Transfer ownership to: Target "primitive country"
    - **Every System Planet:**
      - **Where:**
        - The owner exists
        - **The owner:**
          - Is the same as The root scope
      - Transfer ownership to: Target "primitive country"
  - **Target "primitive country":**
    - Establish Communications No Message: Root
    - Set Starting Resources: **yes**
    - **If the following is true:**
      - Country flag *"denobulan_unity"* is set
    - **Then do:**
      - Set Graphical Culture: Denobulan 01
    - **Otherwise, if:**
      - Country flag *"gorn_empire"* is set
    - **Then do:**
      - Set Graphical Culture: Gorn 01
    - **Otherwise, if:**
      - Country flag *"kazon_sects"* is set
    - **Then do:**
      - Set Graphical Culture: Kazon 01
    - **Otherwise, if:**
      - Country flag *"garidian_republic"* is set
    - **Then do:**
      - Set Graphical Culture: Romulan
    - **Otherwise, if:**
      - Country flag *"xindi_council"* is set
    - **Then do:**
      - Set Graphical Culture: Xindi 01
    - **Otherwise, if:**
      - Country flag *"hazari_tuatara"* is set
    - **Then do:**
      - Set Graphical Culture: Hazari 01
    - **Otherwise, if:**
      - Country flag *"bajoran_republic"* is set
    - **Then do:**
      - Set Graphical Culture: Bajoran 01
    - **Otherwise, if:**
      - Country flag *"caitian_union"* is set
    - **Then do:**
      - Set Graphical Culture: Caitian 01
    - **Otherwise, if:**
      - Country flag *"bolian_league"* is set
    - **Then do:**
      - Set Graphical Culture: Bolian 01
    - **Otherwise, if:**
      - Country flag *"devorian_solidarity"* is set
    - **Then do:**
      - Set Graphical Culture: Devore 01
    - **Otherwise, if:**
      - Country flag *"delta_empire"* is set
    - **Then do:**
      - Set Graphical Culture: Delta 01
    - **Otherwise, if:**
      - Country flag *"miradorn_alliance"* is set
    - **Then do:**
      - Set Graphical Culture: Miradorn 01
    - **Otherwise, if:**
      - Country flag *"tamarian_01"* is set
    - **Then do:**
      - Set Graphical Culture: Tamarian 01
    - **Otherwise, if:**
      - Country flag *"yridian_league"* is set
    - **Then do:**
      - Set Graphical Culture: Yridian 01
    - **Otherwise:**
      - **Randomly choose one of:**
        - **10:**
          - Set Graphical Culture: Generic 01
        - **10:**
          - Set Graphical Culture: Generic 02
        - **10:**
          - Set Graphical Culture: Generic 03
        - **10:**
          - Set Graphical Culture: Generic 04
        - **10:**
          - Set Graphical Culture: Generic 05
        - **10:**
          - Set Graphical Culture: Generic 06
        - **10:**
          - Set Graphical Culture: Generic 07
        - **10:**
          - Set Graphical Culture: Generic 08
        - **10:**
          - Set Graphical Culture: Toxoid 01
    - **Depending on:**
      - Trigger: Has Country Flag
      - **Stone Age:**
        - Remove country flag *"stone_age"*
        - **The root scope:**
          - Set country flag *"uplifted_stone"*
      - **Bronze Age:**
        - Remove country flag *"bronze_age"*
        - **The root scope:**
          - Set country flag *"uplifted_bronze"*
      - **Iron Age:**
        - Remove country flag *"iron_age"*
        - **If the following is true:**
          - Country flag *"was_bronze"* is set
        - **Then do:**
          - **The root scope:**
            - Set country flag *"uplifted_bronze"*
      - **Late Medieval Age:**
        - Remove country flag *"late_medieval_age"*
      - **Renaissance Age:**
        - Remove country flag *"renaissance_age"*
      - **Steam Age:**
        - Remove country flag *"steam_age"*
      - **Industrial Age:**
        - Remove country flag *"industrial_age"*
      - **Machine Age:**
        - Remove country flag *"machine_age"*
      - **Atomic Age:**
        - Remove country flag *"atomic_age"*
      - **Early Space Age:**
        - Remove country flag *"early_space_age"*
      - **Warp-capable Age:**
        - Remove country flag *"warpcapable_age"*
    - Apply opinion modifier *"opinion_enlightened_us"* towards The root scope
    - Set Country Type: Fail text
    - **If the following is true:**
      - **Any one of:**
        - Country flag *"united_federation_of_planets_member"* is set
        - **The root scope:**
          - Country flag *"united_federation_of_planets"* is set
    - **Then do:**
      - Apply opinion modifier *"opinion_federation_membership"* towards The root scope
      - **Set Subject Of:**
        - Who: Root
        - Preset: United Federation of Planets Member World
      - Set Country Type: Ufp Member World
      - **Change Country Flag:**
        - **Icon:**
          - Category: Trek
          - File: Federation4.Dds
        - **Background:**
          - Category: Backgrounds
          - File: 00 Solid.Dds
        - **Colors:**
          - blue
          - customcolor579
          - null
          - null
      - **The root scope:**
        - Trigger event [theFederation.1010](https://www.stnewhorizons.org/ai/events/theFederation.1010.md) after 2 days
    - **Pick a random owned ship:**
      - **Where:**
        - Ship size is **Primitive Space Station**
      - **The fleet:**
        - Destroy Fleet: THIS
    - **Change government:**
      - **Civics:**
        - Civic: Technological Revolution
        - Civic: Prime Directive
      - Authority: Federation Sector
    - **If the following is true:**
      - Has **Fanatic Xenophobe** ethic
    - **Then do:**
      - Country Remove Ethic: Fanatic Xenophobe
      - Country Add Ethic: Xenophobe
    - **Pick a random country:**
      - **Where:**
        - Country flag *"united_federation_of_planets"* is set
      - Apply opinion modifier *"opinion_federation_members"* towards Target "primitive country"
    - Stnh Set Capital Sector Name: **yes**
    - **For every owned planet:**
      - Demolish: **Primitive Dwellings**
      - Demolish: **Stone Palaces**
      - Demolish: **Primitive Farms**
      - Demolish: **Basic Factories**
      - Demolish: **Regional Capitals**
      - Demolish: **Urban Dwellings**
      - Add district: **City**
      - Add district: **Agricultural District**
      - Add district: **Industrial District**
      - Add district: **Commercial District**
      - Build: **Administration Complex**

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_observation.600.a`

## Triggered By (1)

Events that fire this event:

- [\[From.GetName\] Joins the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.1171.md) (`theFederation.1171`) - via option 1 "The Federations Grows."

## Triggers (1)

Events this event fires:

- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1010.md) (`theFederation.1010`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.117.md) (`theFederation.117`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.117.md) (`theFederation.117`)
- depth 1: [\[From.GetName\] Rejects the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.119.md) (`theFederation.119`)
- depth 2: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.1170.md) (`theFederation.1170`)
- depth 3: [\[From.GetName\] Joins the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.1171.md) (`theFederation.1171`)
- depth 4: [Federation Membership](https://www.stnewhorizons.org/ai/events/STH_observation.600.md) (`STH_observation.600`) <- **this event**

## Flags set by this event

`recent_enlightenment_timed`, `uplifted_bronze`, `uplifted_stone`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
