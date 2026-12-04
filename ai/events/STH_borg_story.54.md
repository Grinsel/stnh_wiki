# Borg Invading \[FROM.GetName\]

- **Type:** Event
- **ID:** `STH_borg_story.54`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.54](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.54)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Borg Invading \[FROM.GetName\] (text key `STH_borg_story.54.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgPlanet1` ([image](https://www.stnewhorizons.org/pictures/borgPlanet1.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

Our last line of defence has been breached! The Borg have reached \[FROM.GetName\], and reports are coming in from every military installation across the planet of Borg Drones appearing and decimating our ground forces. They are quickly adapting to our weaponry and the orbiting Cube is destroying all vessels attempting to land allied reinforcements. Our military commanders are predicting the planet will fall within the week. Our last hope to save the planet is to get a team of army commandos into the Borg central Nexus whilst it is vulnerable and before they have a chance to fortify it.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"borg_planet_invasion_cooldown"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"failed_to_stop_borg_cube"*
- **FROM:**
  - +60 Add Planet Devastation
  - **Random Owned Pop Group:**
    - Kill Single Pop: **yes**
  - **Random Owned Pop Group:**
    - Kill Single Pop: **yes**
  - **Random Owned Pop Group:**
    - Kill Single Pop: **yes**
  - Set planet flag *"borg_target_world"* (400 days)

## Options (1)

1. Assemble the commandos at once.

## Option 1 of 1: Assemble the commandos at once.

Button text key: `STH_borg_story.54.a`

### Effects

- **Enable special project:**
  - Name: Destroy Borg Nexus
  - Location: FROM
- Set country flag *"borg_planet_invasion_cooldown"* (400 days)
- **If the following is true:**
  - Is AI-controlled
- **Then do:**
  - **Pick a random owned fleet:**
    - **Where:**
      - **Count Controlled Ship:**
        - **Where:**
          - Ship class is **Transport Ship**
        - Count: at least 3
      - **The leader:**
        - Is Stnh Commander: **yes**
    - **Fleet Action Research Special Project:**
      - Special Project: Destroy Borg Nexus
      - **Target:** FROM

### Flags set

`borg_planet_invasion_cooldown`

## Flags set by this event

`borg_planet_invasion_cooldown`, `borg_target_world`, `failed_to_stop_borg_cube`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
