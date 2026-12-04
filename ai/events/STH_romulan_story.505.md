# Relics of the Sundering

- **Type:** Event
- **ID:** `STH_romulan_story.505`
- **Listed in:** [Events > STH_romulan_story](https://www.stnewhorizons.org/ai/events/groups/sth-romulan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_romulan_story&selectedEvent=STH_romulan_story.505](https://www.stnewhorizons.org/events.html?namespace=STH_romulan_story&selectedEvent=STH_romulan_story.505)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_romulan_story` (faction: romulan, category: story, 33 events)
- **Title:** Relics of the Sundering (text key `STH_romulan_story.505.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_MirrorUniverse1` ([image](https://www.stnewhorizons.org/pictures/mirrorCrisis1.webp))
- **Source file:** `STH_romulan_story_events.txt`

## Description

A detailed survey of the \[198_eridani_black_hole.GetName\] event horizon reveals that in fact six of the seven vessels thought lost here are intact, and indeed due to time dilation their crew and civilian colonists may still be alive and recoverable.

Scientists on \[Root.Capital.GetName\] assert that it may be possible to establish a transporter lock, or a tractor beam which due to subspace mechanics would nullify time dilation locally.

The effort required would be significant however, and the margin for error is narrow indeed.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random system:**
  - **Where:**
    - Star flag *"198"* is set
    - `_eridani = true`
  - **Random System Planet:**
    - **Where:**
      - +198 Has Carrier Flag
      - `_eridani_black_hole = true`
    - Remember this as target *"198"*
    - `_eridani_black_hole = true`
- **Create Ambient Object:**
  - Type: Blacklight
  - Location: Event Target:198 Eridani Black Hole
  - Use 3d Location: **yes**
  - **Entity Offset:**
    - `min = 30`
    - `max = 30`
  - **Entity Offset Angle:**
    - `min = 0`
    - `max = 360`
- **Last Created Ambient Object:**
  - Set Ambient Object Flag: Ancient Romulan Colony Ship Blacklight
  - Remember this as target *"ancient_romulan_colony_ship_blacklight"*
- **Create Ambient Object:**
  - Type: Bloodwing
  - Location: Event Target:198 Eridani Black Hole
  - Use 3d Location: **yes**
  - **Entity Offset:**
    - `min = 30`
    - `max = 30`
  - **Entity Offset Angle:**
    - `min = 0`
    - `max = 360`
- **Last Created Ambient Object:**
  - Set Ambient Object Flag: Ancient Romulan Colony Ship Bloodwing
  - Remember this as target *"ancient_romulan_colony_ship_bloodwing"*
- **Create Ambient Object:**
  - Type: Forge
  - Location: Event Target:198 Eridani Black Hole
  - Use 3d Location: **yes**
  - **Entity Offset:**
    - `min = 30`
    - `max = 30`
  - **Entity Offset Angle:**
    - `min = 0`
    - `max = 360`
- **Last Created Ambient Object:**
  - Set Ambient Object Flag: Ancient Romulan Colony Ship Forge
  - Remember this as target *"ancient_romulan_colony_ship_forge"*
- **Create Ambient Object:**
  - Type: Lance
  - Location: Event Target:198 Eridani Black Hole
  - Use 3d Location: **yes**
  - **Entity Offset:**
    - `min = 30`
    - `max = 30`
  - **Entity Offset Angle:**
    - `min = 0`
    - `max = 360`
- **Last Created Ambient Object:**
  - Set Ambient Object Flag: Ancient Romulan Colony Ship Lance
  - Remember this as target *"ancient_romulan_colony_ship_lance"*
- **Create Ambient Object:**
  - Type: Pennon
  - Location: Event Target:198 Eridani Black Hole
  - Use 3d Location: **yes**
  - **Entity Offset:**
    - `min = 30`
    - `max = 30`
  - **Entity Offset Angle:**
    - `min = 0`
    - `max = 360`
- **Last Created Ambient Object:**
  - Set Ambient Object Flag: Ancient Romulan Colony Ship Pennon
  - Remember this as target *"ancient_romulan_colony_ship_pennon"*

## Options (1)

1. Proceed.

## Option 1 of 1: Proceed.

Button text key: `STH_romulan_story.505.a`

### Effects

- **Enable special project:**
  - Name: Relics of the Sundering
  - Location: Event Target:Ancient Romulan Colony Ship Blacklight
  - Owner: Root
- **Enable special project:**
  - Name: Relics of the Sundering
  - Location: Event Target:Ancient Romulan Colony Ship Bloodwing
  - Owner: Root
- **Enable special project:**
  - Name: Relics of the Sundering
  - Location: Event Target:Ancient Romulan Colony Ship Forge
  - Owner: Root
- **Enable special project:**
  - Name: Relics of the Sundering
  - Location: Event Target:Ancient Romulan Colony Ship Lance
  - Owner: Root
- **Enable special project:**
  - Name: Relics of the Sundering
  - Location: Event Target:Ancient Romulan Colony Ship Pennon
  - Owner: Root

## Flags set by this event

`ancient_romulan_colony_ship_blacklight`, `ancient_romulan_colony_ship_bloodwing`, `ancient_romulan_colony_ship_forge`, `ancient_romulan_colony_ship_lance`, `ancient_romulan_colony_ship_pennon`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
