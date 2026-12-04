# No Mercy

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.81`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.81](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.81)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** No Mercy (text key `STH_MirrorUniverse_event.81.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `sth_GFX_evt_empire_fleet` ([image](https://www.stnewhorizons.org/pictures/empire_fleet.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

Captain \[Root.GetLeaderName\] ordered that the \[Root.GetName\] open fire on \[terran_mirrorMirror_colony_planet.GetName\]. It did not take long for the dilithium deposits to ignite and cause a chain reaction, resulting in the irradiation of the planet and the annihilation of the population that lived there.

With the dilithium destroyed and the people there wiped out, it will send a powerful message to others who try to defy the \[Root.Owner.GetName\]...

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Terran MirrorMirror Colony Planet
  - **Target "terran mirrorMirror colony country":**
    - **Every Owned Pop Group:**
      - Kill Single Pop: **yes**
  - Remember this as target *"nuked_planet"*

## Options (1)

1. Long live the \[Root.Owner.GetName\]!

## Option 1 of 1: Long live the \[Root.Owner.GetName\]!

Button text key: `STH_MirrorUniverse_event.81.a`

### Effects

- **The owner:**
  - End event chain: *"terran_mirrorMirror_chain"*
- ***Behind the scenes:***
  - **The owner:**
    - Remove country flag *"mirrorMirror_event_prebegun"*
    - Remove country flag *"mirrorMirror_event_begun"*
    - **If the following is true:**
      - Country flag *"mirrorMirror_event_influenced"* is set
    - **Then do:**
      - Remove country flag *"mirrorMirror_event_influenced"*
    - Set country flag *"mirrorMirror_event_finished"*
    - **If the following is true:**
      - **Not:** Country flag *"mirrorMirror_event_loyal"* is set
    - **Then do:**
      - Set country flag *"mirrorMirror_event_loyal"*
    - **Pick a random owned planet:**
      - **Where:**
        - **The planet:**
          - Has Carrier Flag: Terran MirrorMirror Colony Planet
      - **The planet:**
        - **Carrier Event:**
          - Id: STH MirrorUniverse Event.100

### Flags set

`mirrorMirror_event_finished`, `mirrorMirror_event_loyal`

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `terran_mirrorMirror_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_empire_fleet`
- **Source file:** `STH_MirrorUniverse_event_chains.txt`
- **Other events referring to it (2):** [Aggressive Negotiations](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.67.md) (`STH_MirrorUniverse_event.67`), [Enslaved Diplomacy](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.82.md) (`STH_MirrorUniverse_event.82`)

## Flags set by this event

`mirrorMirror_event_finished`, `mirrorMirror_event_loyal`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
