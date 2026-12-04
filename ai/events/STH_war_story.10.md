# Ambush!

- **Type:** Event
- **ID:** `STH_war_story.10`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.10](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** Ambush! (text key `STH_war_story.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_romulan_earth_war1` ([image](https://www.stnewhorizons.org/pictures/romulan_earth_war_1.webp))
- **Source file:** `STH_war_story_events.txt`

## Description

As our ships drop out of warp, it is clear we have dropped into an ambush... by vessels flying the flag of \[Root.GetName\], how could this be? Someone is clearly trying to set us up...

It matters not we must stop this attack and uncover what is going on here.

## Options (1)

1. Battle Stations.

## Option 1 of 1: Battle Stations.

Button text key: `STH_war_story.10.a`

### Effects

- Set country flag *"romulan_war_attacked_country"*
- ***Behind the scenes:***
  - **Create a new country:**
    - Name: Mysterious Country
    - Ship Prefix:
    - Type: Pirate
    - Auto Delete: **no**
    - Species: Root
    - **Ethos:**
      - Ethic: Militarist
    - **Effect:**
      - Set country flag *"romulan_earth_war_fake_country2"*
      - Remember this globally as target *"romulan_earth_war_fake_country2"*
      - Set country flag *"sth_event_country"*
      - **Set Faction Hostility:**
        - Become hostile towards yes
      - **Give Tech No Error Effect:**
        - MESSAGE: **no**
        - Tech: The NX Project
      - **Give Tech No Error Effect:**
        - MESSAGE: **no**
        - Tech: Rea Class Bird-of-Prey
      - **If the following is true:**
        - Target "united federation of planets" exists
      - **Then do:**
        - **Establish Contact:**
          - Who: Event Target:United Federation Of Planets
          - Location: Event Target:United Federation Of Planets.Capital Scope
      - **If the following is true:**
        - Target "united earth" exists
      - **Then do:**
        - **Establish Contact:**
          - Who: Event Target:United Earth
          - Location: Event Target:United Earth.Capital Scope
      - **Create a new fleet:**
        - Name:
        - **Settings:**
          - Can Upgrade: **no**
          - Can Change Composition: **no**
        - **Effect:**
          - Transfer ownership to: Target "romulan earth war fake country2"
          - Set Location: Event Target:Earth Romulan War Unity Country 2.Capital Scope
          - Set fleet flag *"romulan_earth_war_fake_country_fleet"*
          - **Create a new ship:**
            - Name: NX 01
            - Design: NX Class
          - **Create a new ship:**
            - Name: NX 02
            - Design: NX Class
          - **Create a new ship:**
            - Name: NX 03
            - Design: NX Class
          - **Create a new ship:**
            - Name: Drone 1
            - Design: Romulan Drone
            - Graphical Culture: Romulan
            - Prefix: **no**

### Flags set

`romulan_earth_war_fake_country2`, `romulan_earth_war_fake_country_fleet`, `romulan_war_attacked_country`, `sth_event_country`

## Flags set by this event

`romulan_earth_war_fake_country2`, `romulan_earth_war_fake_country_fleet`, `romulan_war_attacked_country`, `sth_event_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
