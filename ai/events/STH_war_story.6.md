# Ambush

- **Type:** Event
- **ID:** `STH_war_story.6`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.6](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.6)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** Ambush (text key `STH_war_story.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulan_earth_war1` ([image](https://www.stnewhorizons.org/pictures/romulan_earth_war_1.webp))
- **Source file:** `STH_war_story_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

As our fleet reaches our damaged vessel, which has clearly taken a significant amount of damage from the attack, sensors pick up another fleet inbound with weapons hot.

The vessels appear to be Vulcan in design... why would the Vulcan's be attacking us?

## Description variant 2 of 4

As our fleet reaches our damaged vessel, which has clearly taken a significant amount of damage from the attack, sensors pick up another fleet inbound with weapons hot.

The vessels appear to be Vulcan in design... It appears our military experts were right not to trust those green-blooded cowards after all!

## Description variant 3 of 4

As our fleet reaches our damaged vessel, which has clearly taken a significant amount of damage from the attack, sensors pick up another fleet inbound with weapons hot.

The vessels appear to from the Andorian Empire, those fools appear to be attacking us without reason!

## Description variant 4 of 4

As our fleet reaches our damaged vessel, which has clearly taken a significant amount of damage from the attack, sensors pick up another fleet inbound with weapons hot.

The vessels appear to be from the United Earth... this is a most illogical move.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"rom_earth_war_unity_ship_1"* is set
  - **The fleet:**
    - Set Event Locked: **no**

## Options (1)

1. What is happening?

## Option 1 of 1: What is happening?

Button text key: `STH_war_story.6.a`

### Effects

- **If the following is true:**
  - Country flag *"united_earth"* is set OR Country flag *"united_federation_of_planets"* is set OR Country flag *"andorian_empire"* is set
- **Then do:**
  - **Create a new country:**
    - Name: Vulcan High Command
    - Ship Prefix: VSS
    - Type: Pirate
    - Auto Delete: **no**
    - Species: Event Target:VulcanSpecies
    - **Flag:**
      - **Icon:**
        - Category: Trek
        - File: Vulcan2.Dds
      - **Background:**
        - Category: Backgrounds
        - File: 00 Solid.Dds
      - **Colors:**
        - customcolor1798
        - customcolor1798
        - null
        - null
    - **Ethos:**
      - Ethic: Militarist
    - **Effect:**
      - Set country flag *"romulan_fake_vulcan"*
      - Set country flag *"sth_event_country"*
      - Remember this globally as target *"romulan_fake_vulcan"*
      - **Set Faction Hostility:**
        - Become hostile towards yes
      - **Create a new fleet:**
        - Name:
        - **Settings:**
          - Can Upgrade: **no**
          - Can Change Composition: **no**
        - **Effect:**
          - Transfer ownership to: Target "romulan fake vulcan"
          - Set Location: Event Target:Rom Earth War Unity Ship 1
          - Set fleet flag *"romulan_fake_vulcan_fleet"*
          - **Create a new ship:**
            - Name: VSS T'Rukh
            - Design: VSS Seleya
            - Graphical Culture: Hero Ships 01
            - Prefix: **no**
            - **Effect:**
              - Apply modifier **"ENT"**
- **If the following is true:**
  - Country flag *"vulcan_high_command"* is set OR Country flag *"confederacy_of_surak"* is set
- **Then do:**
  - **Create a new country:**
    - Name: United Earth
    - Ship Prefix: USS
    - Type: Pirate
    - Auto Delete: **no**
    - Species: Event Target:HumanSpecies
    - **Flag:**
      - **Icon:**
        - Category: Human
        - File: Flag Human 9.Dds
      - **Background:**
        - Category: Backgrounds
        - File: 00 Solid.Dds
      - **Colors:**
        - blue
        - blue
        - null
        - null
    - **Ethos:**
      - Ethic: Militarist
    - **Effect:**
      - Set country flag *"romulan_fake_earth"*
      - Remember this globally as target *"romulan_fake_earth"*
      - Set country flag *"sth_event_country"*
      - **Set Faction Hostility:**
        - Become hostile towards yes
      - **Create a new fleet:**
        - Name:
        - **Settings:**
          - Can Upgrade: **no**
          - Can Change Composition: **no**
        - **Effect:**
          - Transfer ownership to: Target "romulan fake earth"
          - Set Location: Event Target:Rom Earth War Unity Ship 1
          - Set fleet flag *"romulan_fake_earth_fleet"*
          - **Create a new ship:**
            - Name: NX 01
            - Design: NX Class
- **If the following is true:**
  - Country flag *"tellarian_technocracy"* is set
- **Then do:**
  - **Create a new country:**
    - Name: Andorian Empire
    - Ship Prefix: IGS
    - Type: Pirate
    - Auto Delete: **no**
    - Species: Event Target:Andor
    - **Flag:**
      - **Icon:**
        - Category: Trek
        - File: Andorian.Dds
      - **Background:**
        - Category: Backgrounds
        - File: 00 Solid.Dds
      - **Colors:**
        - customcolor1481
        - customcolor1181
        - null
        - null
    - **Ethos:**
      - Ethic: Militarist
    - **Effect:**
      - Set country flag *"romulan_fake_andorian"*
      - Remember this globally as target *"romulan_fake_andorian"*
      - Set country flag *"sth_event_country"*
      - **Set Faction Hostility:**
        - Become hostile towards yes
      - **Create a new fleet:**
        - Name:
        - **Settings:**
          - Can Upgrade: **no**
          - Can Change Composition: **no**
        - **Effect:**
          - Transfer ownership to: Target "romulan fake andorian"
          - Set Location: Event Target:Rom Earth War Unity Ship 1
          - Set fleet flag *"romulan_fake_andorian_fleet"*
          - **Create a new ship:**
            - Name: IGS Kumari
            - Design: IGS Kumari
            - Graphical Culture: Hero Ships 01
            - Prefix: **no**
            - **Effect:**
              - Apply modifier **"ENT"**
          - **Create a new ship:**
            - Name: IGS Rashmi
            - Design: IGS Kumari
            - Graphical Culture: Hero Ships 01
            - Prefix: **no**
            - **Effect:**
              - Apply modifier **"ENT"**

### Flags set

`romulan_fake_andorian`, `romulan_fake_andorian_fleet`, `romulan_fake_earth`, `romulan_fake_earth_fleet`, `romulan_fake_vulcan`, `romulan_fake_vulcan_fleet`, `sth_event_country`

## Flags set by this event

`romulan_fake_andorian`, `romulan_fake_andorian_fleet`, `romulan_fake_earth`, `romulan_fake_earth_fleet`, `romulan_fake_vulcan`, `romulan_fake_vulcan_fleet`, `sth_event_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
