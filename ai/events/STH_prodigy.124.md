# War with the Vau N'Akat

- **Type:** Event
- **ID:** `STH_prodigy.124`
- **Listed in:** [Events > STH_prodigy](https://www.stnewhorizons.org/ai/events/groups/sth-prodigy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.124](https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.124)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_prodigy` (faction: generic, category: story, 89 events)
- **Title:** War with the Vau N'Akat (text key `STH_prodigy.124.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_prodigy_wormhole` ([image](https://www.stnewhorizons.org/pictures/prodigy_wormhole.webp))
- **Source file:** `STH_prodigy_story_events.txt`

## Description

As feared following the attack by the Diviner, the Vau N'Akat are declaring war on us for a perceived attack that they believe we would have committed in the future.

The tunnel that was opened by the Protostar has been stabilised and now offers a route between our worlds and a way fot them to attack us.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random system:**
  - **Where:**
    - Star flag *"vau_nakat_homeworld"* is set
  - Remember this as target *"solum_system"*
- **Pick a random owned planet:**
  - **Where:**
    - Is not the capital
    - Is a colony
  - **The star system:**
    - Remember this as target *"prodigy_system"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- **If the following is true:**
  - **Not:** Global flag *"wormhole_to_solum"* is set
- **Then do:**
  - Set global flag *"wormhole_to_solum"*
  - Add Seen Bypass Type: Wormhole
  - **Target "prodigy system":**
    - **If the following is true:**
      - Has Natural Wormhole: **no**
    - **Then do:**
      - **Spawn Natural Wormhole:**
        - Bypass Type: Wormhole
        - Random Pos: **no**
        - +100 Orbit Angle
        - -150 Orbit Distance
  - **Target "solum system":**
    - **If the following is true:**
      - Has Natural Wormhole: **no**
    - **Then do:**
      - **Spawn Natural Wormhole:**
        - Bypass Type: Wormhole
        - Random Pos: **no**
        - +360 Orbit Angle
        - +20 Orbit Distance
      - Link Wormholes: Event Target:Prodigy System
  - **Pick a random country:**
    - **Where:**
      - Country flag *"vau_nakat_order"* is set
    - **Declare War:**
      - **Target:** event_target:prodigy_target_country
      - Attacker War Goal: Wg Fe Cleanse Border Worlds

### Flags set

`wormhole_to_solum`

## Flags set by this event

`wormhole_to_solum`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
