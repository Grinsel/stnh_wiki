# Enslaved Diplomacy

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.82`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.82](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.82)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** Enslaved Diplomacy (text key `STH_MirrorUniverse_event.82.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `sth_GFX_evt_empire_fleet` ([image](https://www.stnewhorizons.org/pictures/empire_fleet.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

Captain \[Root.GetLeaderName\] beamed down to the surface of \[terran_mirrorMirror_colony_planet.GetName\] to negotiate terms of surrender. Although they initially resisted, they were eventually persuaded that the only way their people would survive would be to surrender willingly and allow themselves to be enslaved.

Although Captain \[Root.GetLeaderName\] disobeyed orders by not destroying the dilithium, the fact that it was secured for the \[Root.Owner.GetName\] has made Fleet Command forget about this dereliction of duty. However, Captain \[Root.GetLeaderName\] may find they are being watched more closely in future, which will make any attempts at bringing about a more peaceful and benevolent society even more difficult than before...

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Terran MirrorMirror Colony Planet
  - Transfer ownership to: Target "terran empire"
  - **Target "terran empire":**
    - **Every Owned Pop Group:**
      - **Where:**
        - Is Species: Event Target:Terran MirrorMirror Colony Species
      - **Modify Species:**
        - Species: This
        - **Effect:**
          - **Set Citizenship Type:**
            - Empire: Event Target:Terran Empire
            - Type: Slaves
            - Cooldown: **no**
          - **Set Living Standard:**
            - Empire: Event Target:Terran Empire
            - Type: Basic Subsistence
            - Cooldown: **no**
          - **Set Slavery Type:**
            - Empire: Event Target:Terran Empire
            - Type: Chattel Slavery
            - Cooldown: **no**
- **The fleet:**
  - **The leader:**
    - **If the following is true:**
      - Has trait **Parallel Survivor**
    - **Then do:**
      - Lose trait: **Parallel Survivor**
      - Gain trait: **Parallel Believer**

## Options (1)

1. A lot of work to do yet...

## Option 1 of 1: A lot of work to do yet...

Button text key: `STH_MirrorUniverse_event.82.a`

### Effects

- **The owner:**
  - End event chain: *"terran_mirrorMirror_chain"*
- ***Behind the scenes:***
  - **The owner:**
    - Remove country flag *"mirrorMirror_event_prebegun"*
    - Remove country flag *"mirrorMirror_event_begun"*
    - **If the following is true:**
      - Country flag *"mirrorMirror_event_loyal"* is set
    - **Then do:**
      - Remove country flag *"mirrorMirror_event_loyal"*
    - Set country flag *"mirrorMirror_event_finished"*
    - **If the following is true:**
      - **Not:** Country flag *"mirrorMirror_event_influenced"* is set
    - **Then do:**
      - Set country flag *"mirrorMirror_event_influenced"*

### Flags set

`mirrorMirror_event_finished`, `mirrorMirror_event_influenced`

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `terran_mirrorMirror_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_empire_fleet`
- **Source file:** `STH_MirrorUniverse_event_chains.txt`
- **Other events referring to it (2):** [Aggressive Negotiations](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.67.md) (`STH_MirrorUniverse_event.67`), [No Mercy](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.81.md) (`STH_MirrorUniverse_event.81`)

## Flags set by this event

`mirrorMirror_event_finished`, `mirrorMirror_event_influenced`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
