# \[Root.GetSpeciesAdj\] Captives

- **Type:** Event
- **ID:** `anomaly.3094`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3094](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3094)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** \[Root.GetSpeciesAdj\] Captives (text key `anomaly.3094.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `no_video_feed_room` ([image](https://www.stnewhorizons.org/pictures/no_video_feed_room.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

Oh thank you! Thank you, \[Root.GetRulerTitle\]. We're being held in some space station, but I have no idea where we are beyond that.

I will increase the transmission burst now, it should let you triangulate the location of this prison from the emergency buoy...

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"captive_rescue"*
- **If the following is true:**
  - **Any System:**
    - **Distance:**
      - Source: Event Target:Buoy
      - Use Bypasses: **no**
      - +1 Min Jumps
      - +6 Max Jumps
    - **None of these:**
      - space_owner exists
      - Star flag *"hostile_system"* is set
      - **For any ship in system where:**
        - *Always*
    - **Any System Planet:**
      - Is Asteroid: **yes**
- **Then do:**
  - **Pick a random system:**
    - **Where:**
      - **Distance:**
        - Source: Event Target:Buoy
        - Use Bypasses: **no**
        - +1 Min Jumps
        - +6 Max Jumps
      - **None of these:**
        - space_owner exists
        - Star flag *"hostile_system"* is set
        - **For any ship in system where:**
          - *Always*
      - **Any System Planet:**
        - Is Asteroid: **yes**
    - Set star flag *"ransomeer_system"*
    - Remember this as target *"the_ransomeer_system"*
- **Otherwise:**
  - **Pick a random system:**
    - **Where:**
      - **Distance:**
        - Source: Event Target:Buoy
        - Use Bypasses: **no**
        - +1 Min Jumps
        - +6 Max Jumps
      - Is owned by ROOT
      - **Any System Planet:**
        - Is Asteroid: **yes**
    - Set star flag *"ransomeer_system"*
    - Remember this as target *"the_ransomeer_system"*
- **Target "the ransomeer system":**
  - **Random System Planet:**
    - **Where:**
      - Is Asteroid: **yes**
    - Remember this as target *"ransomeer_asteroid"*
  - **Create a new country:**
    - Name: NAME Ransomeers
    - Type: Faction
    - Name List: PRT1
    - Auto Delete: **no**
  - **The newly created country:**
    - Remember this as target *"ransomeer"*
    - Set country flag *"ransomeer_flag"*
    - Establish Communications No Message: Root
    - **Create a new fleet:**
      - Name: NAME Ransomeer Base
      - **Effect:**
        - Remember this as target *"ransomeer_base"*
        - Transfer ownership to: The previous scope
        - **Create a new ship:**
          - Name: NAME Ingrates Inferno
          - Design: NAME Pirate Nest
          - Graphical Culture: Pirate 01
        - Set Location: Event Target:Ransomeer Asteroid
        - Set fleet flag *"ransomeer_base_flag"*
    - **Create a new leader:**
      - Class: Commander
      - Species: Root.Owner Species
      - Name:
      - +2 Skill
    - **Create a new fleet:**
      - Name: NAME Ransomeers
      - **Effect:**
        - Transfer ownership to: PREV
        - **Create Ship Design:**
          - Design: Yridian Destroyer
        - **Create a new ship:**
          - Name:
          - Design: Last Created Design
          - Graphical Culture: Pirate 01
        - **Create a new ship:**
          - Name:
          - Design: Last Created Design
          - Graphical Culture: Pirate 01
        - **Create a new ship:**
          - Name:
          - Design: Last Created Design
          - Graphical Culture: Pirate 01
        - **Create a new ship:**
          - Name:
          - Design: Last Created Design
          - Graphical Culture: Pirate 01
        - **Create a new ship:**
          - Name:
          - Design: Last Created Design
          - Graphical Culture: Pirate 01
        - Assign leader: last_created_leader
        - Set Location: Event Target:Ransomeer Asteroid
- **Set Relation Flag:**
  - Who: Event Target:Ransomeer
  - Flag: Ransomeer Relation

## Options (1)

1. Position recorded in the Situation Log.

## Option 1 of 1: Position recorded in the Situation Log.

Button text key: `anomaly.3094.a`

### Effects

- **Begin event chain:**
  - Event Chain: Ransomeer Chain
  - **Target:** root
- ***Behind the scenes:***
  - **Create a point of interest:**
    - Id: Ransomeer Poi
    - Name: Ransomeer Base
    - Desc: The Ransomeers have made a home out of an abandoned alien mining station.
    - Event Chain: Ransomeer Chain
    - Location: Event Target:Ransomeer Base

## Triggered By (1)

Events that fire this event:

- [\[Root.GetSpeciesAdj\] Captives](https://www.stnewhorizons.org/ai/events/anomaly.3092.md) (`anomaly.3092`) - via option 3 "We will rescue you."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [The Ransomeers: SOS](https://www.stnewhorizons.org/ai/events/anomaly.3091.md) (`anomaly.3091`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Ransomeers: SOS](https://www.stnewhorizons.org/ai/events/anomaly.3091.md) (`anomaly.3091`)
- depth 1: [\[Root.GetSpeciesAdj\] Captives](https://www.stnewhorizons.org/ai/events/anomaly.3092.md) (`anomaly.3092`)
- depth 2: [\[Root.GetSpeciesAdj\] Captives](https://www.stnewhorizons.org/ai/events/anomaly.3093.md) (`anomaly.3093`)
- depth 2: [\[Root.GetSpeciesAdj\] Captives](https://www.stnewhorizons.org/ai/events/anomaly.3094.md) (`anomaly.3094`) <- **this event**

## Flags set by this event

`captive_rescue`, `ransomeer_base_flag`, `ransomeer_flag`, `ransomeer_system`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
