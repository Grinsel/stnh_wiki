# No help coming

- **Type:** Event
- **ID:** `STH_klingon_story.3007`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.3007](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.3007)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** No help coming (text key `STH_klingon_story.3007.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_burning_settlement` ([image](https://www.stnewhorizons.org/pictures/burning_settlement.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

Only one foreign power received our SOS call, and the Federation has refused to answer our call to arms. We must now deal with this threat on our own.

## Options (1)

1. More glory for us.

## Option 1 of 1: More glory for us.

Button text key: `STH_klingon_story.3007.a`

### Effects

- Apply opinion modifier *"opinion_abandoned"* towards Target "united federation of planets"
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
      - **Copy Techs From:**
        - **Target:** event_target:romulan_star_empire
      - Set country flag *"sth_event_country"*
  - **The newly created country:**
    - Set Graphical Culture: Romulan
    - Set country flag *"romulan_narendra_country"*
    - Remember this globally as target *"romulan_narendra_country"*
    - **Target "united federation of planets":**
      - Establish Communications No Message: Prev
    - **Target "klingon empire":**
      - Establish Communications No Message: Prev
    - **Set Faction Hostility:**
      - Become hostile towards yes
    - +0.00005 Create Fleet From Naval Cap
    - **The newly created fleet:**
      - Set fleet flag *"romulan_narendra_fleet"*
      - **Set Location:**
        - **Target:** event_target:narendra_destination
        - +100 Distance
        - Angle:
      - **The owner:**
        - **Create a new leader:**
          - Class: Commander
          - Species: Event Target:RomulanSpecies
          - Name: Telak
          - Gender: Male
          - +5 Skill
      - Assign leader: last_created_leader

### Flags set

`romulan_narendra_country`, `romulan_narendra_fleet`, `sth_event_country`

## Triggered By (1)

Events that fire this event:

- [Klingons Call for Help](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3006.md) (`STH_klingon_story.3006`) - via option 4 "Refuse to help."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [`STH_klingon_story.3000`](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3000.md)
- depth 5: [Celebration of a Local Hero](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3001.md) (`STH_klingon_story.3001`)
- depth 6: [Disrespect from the Klingons](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3002.md) (`STH_klingon_story.3002`)
- depth 7: [\[narendra_planet.GetName\] is under attack!](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3004.md) (`STH_klingon_story.3004`)
- depth 8: [\[narendra_planet.GetName\] is under attack!](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3005.md) (`STH_klingon_story.3005`)
- depth 9: [Klingons Call for Help](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3006.md) (`STH_klingon_story.3006`)
- depth 10: [No help coming](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3007.md) (`STH_klingon_story.3007`) <- **this event**

## Flags set by this event

`romulan_narendra_country`, `romulan_narendra_fleet`, `sth_event_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
