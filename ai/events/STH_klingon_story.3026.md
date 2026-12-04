# Failed to provide Aid

- **Type:** Event
- **ID:** `STH_klingon_story.3026`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.3026](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.3026)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** Failed to provide Aid (text key `STH_klingon_story.3025.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_klingonShip` ([image](https://www.stnewhorizons.org/pictures/klingonShip.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

Our failure to send ships to aid the Klingons represents a shameful stain on our reputation within the galaxy, we can only hope that the death toll does not become to high.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- ***Behind the scenes:***
  - **Create a new country:**
    - Name: Unidentified Attackers
    - Ship Prefix: IRW
    - Type: Enclave
    - Auto Delete: **no**
    - Species: Event Target:RomulanSpecies
    - **Flag:**
      - **Icon:**
        - Category: Trek
        - File: Romulan2.Dds
      - **Background:**
        - Category: Backgrounds
        - File: Circle.Dds
      - **Colors:**
        - green
        - black
        - null
        - null
    - **Ethos:**
      - Ethic: Militarist
    - **Effect:**
      - Set country flag *"sth_event_country"*
  - **The newly created country:**
    - Set Graphical Culture: Romulan
    - Set country flag *"romulan_narendra_country"*
    - Remember this globally as target *"romulan_narendra_country"*
    - **Target "klingon empire":**
      - Establish Communications No Message: Prev
    - **Set Faction Hostility:**
      - Become hostile towards yes
  - **Create a new fleet:**
    - Name: Hostile Fleet
    - **Settings:**
      - Is Boss: **yes**
      - Can Upgrade: **no**
      - Can Disband: **no**
      - Can Change Composition: **no**
      - Can Change Leader: **no**
      - Uses Naval Capacity: **no**
  - **The newly created fleet:**
    - Transfer ownership to: Target "romulan star empire"
    - Set fleet flag *"romulan_narendra_fleet"*
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Battleship II
      - Prefix: **yes**
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Battleship II
      - Prefix: **yes**
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Battleship Ia
      - Prefix: **yes**
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Battleship Ia
      - Prefix: **yes**
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Battleship Ia
      - Prefix: **yes**
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Warbird III
      - Prefix: **yes**
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Warbird III
      - Prefix: **yes**
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Warbird III
      - Prefix: **yes**
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Warbird III
      - Prefix: **yes**
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Warbird III
      - Prefix: **yes**
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Interceptor II
      - Prefix: **yes**
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Interceptor II
      - Prefix: **yes**
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Interceptor II
      - Prefix: **yes**
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Bird-of-Prey II
      - Prefix: **yes**
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Bird-of-Prey II
      - Prefix: **yes**
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Bird-of-Prey II
      - Prefix: **yes**
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Bird-of-Prey II
      - Prefix: **yes**
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Bird-of-Prey II
      - Prefix: **yes**
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Bird-of-Prey II
      - Prefix: **yes**
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Bird-of-Prey II
      - Prefix: **yes**
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Bird-of-Prey II
      - Prefix: **yes**
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Bird-of-Prey II
      - Prefix: **yes**
    - Transfer ownership to: Target "romulan narendra country"
    - **Set Location:**
      - **Target:** event_target:narendra_destination
      - +100 Distance
      - Angle:
    - Set Fleet Stance: Aggressive
    - +500 Set Aggro Range
    - Set Aggro Range Measure From: Self
    - **Every Owned Ship:**
      - Apply modifier **"TNG2"** for -1 days
      - Apply modifier **"Hero Vessel"** for -1 days
    - **The owner:**
      - **Create a new leader:**
        - Class: Commander
        - Species: Event Target:RomulanSpecies
        - Name: Telak
        - Gender: Male
        - +7 Skill
    - Assign leader: last_created_leader

### Flags set

`romulan_narendra_country`, `romulan_narendra_fleet`, `sth_event_country`

## Triggered By (1)

Events that fire this event:

- [Failed to provide Aid](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3025.md) (`STH_klingon_story.3025`) - via option 1 "Understood."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Failed to provide Aid](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3025.md) (`STH_klingon_story.3025`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Failed to provide Aid](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3025.md) (`STH_klingon_story.3025`)
- depth 1: [Failed to provide Aid](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3026.md) (`STH_klingon_story.3026`) <- **this event**

## Flags set by this event

`romulan_narendra_country`, `romulan_narendra_fleet`, `sth_event_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
