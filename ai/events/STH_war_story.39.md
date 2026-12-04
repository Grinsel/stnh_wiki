# Attack in Progress

- **Type:** Event
- **ID:** `STH_war_story.39`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.39](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.39)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** Attack in Progress (text key `STH_war_story.39.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_coalition_fleet` ([image](https://www.stnewhorizons.org/pictures/coalition_fleet.webp))
- **Source file:** `STH_war_story_events.txt`

## Description

Thanks to the early warning provided our fleet has arrived just in time to face off against the mysterious attackers. We must stand firm and defeat the invaders and if possible give our forces enough time to uncover who is behind this.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Attacked Member Planet2
  - Remember this as target *"attacked_member_planet2"*

## Options (1)

1. Battle Stations.

## Option 1 of 1: Battle Stations.

Button text key: `STH_war_story.39.a`

### Effects

- ***Behind the scenes:***
  - **Create a new country:**
    - Name: Hostile Fleet
    - Ship Prefix: IRW
    - Type: Pirate
    - Auto Delete: **no**
    - Species: Event Target:RomulanSpecies
    - **Flag:**
      - **Icon:**
        - Category: Trek
        - File: Romulan2.Dds
      - **Background:**
        - Category: Backgrounds
        - File: 00 Solid.Dds
      - **Colors:**
        - customcolor1720
        - customcolor1720
        - null
        - null
    - **Ethos:**
      - Ethic: Militarist
    - **Effect:**
      - Set country flag *"romulan_attack_country"*
      - Remember this globally as target *"romulan_attack_country"*
      - **Set Faction Hostility:**
        - Become hostile towards yes
      - **Create a new fleet:**
        - Name:
        - **Settings:**
          - Can Upgrade: **no**
          - Can Change Composition: **no**
        - **Effect:**
          - Transfer ownership to: Target "romulan attack country"
          - Set Location: Event Target:Attacked Member Planet2
          - Set fleet flag *"romulan_attack_fleet"*
          - **Create a new ship:**
            - Name:
            - Design: Rom Bop Rea
          - **Create a new ship:**
            - Name:
            - Design: Rom Bop Rea
          - **Create a new ship:**
            - Name:
            - Design: Rom Bop Rea
          - **Create a new ship:**
            - Name:
            - Design: Romulan Drone
            - Graphical Culture: Romulan
            - Prefix: **no**

### Flags set

`romulan_attack_country`, `romulan_attack_fleet`

## Flags set by this event

`romulan_attack_country`, `romulan_attack_fleet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
