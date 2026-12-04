# The colAndor Scrolls

- **Type:** Event
- **ID:** `STH_tellarite_story.15`
- **Listed in:** [Events > STH_tellarite_story](https://www.stnewhorizons.org/ai/events/groups/sth-tellarite-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tellarite_story&selectedEvent=STH_tellarite_story.15](https://www.stnewhorizons.org/events.html?namespace=STH_tellarite_story&selectedEvent=STH_tellarite_story.15)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tellarite_story` (faction: generic, category: story, 26 events)
- **Title:** The colAndor Scrolls (text key `STH_tellarite_story.15.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from.capital_scope`
- **Picture:** `sth_GFX_evt_federationTellar` ([image](https://www.stnewhorizons.org/pictures/federationTellar.webp))
- **Source file:** `STH_tellarite_story_events.txt`

## Description

Rogue elements within the \[Root.GetName\] military structure have taken it upon themselves to strike at \[From.Capital.GetName\] to force the return of the colAndor scrolls. While the \[Root.GetRulerTitle\] has condemned the attacks, many on \[Root.Capital.GetName\] wish to see them succeed swiftly.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"colAndorScrollsAttackTellar"* (720 days)
- Remember this globally as target *"triggered_colAndor_attack"*
- **Create a new country:**
  - Name: Andorian Nationalists
  - Type: Faction
  - Auto Delete: **no**
  - **Flag:**
    - **Icon:**
      - Category: Trek
      - File: Andorian.Dds
    - **Background:**
      - Category: Backgrounds
      - File: New Dawn.Dds
    - **Colors:**
      - black
      - black
      - null
      - null
  - **Effect:**
    - Set country flag *"andorianNationalists_colAndor"*
    - Set country flag *"sth_event_country"*
    - Remember this globally as target *"andorianNationalists_colAndor"*
    - **Copy Techs From:**
      - **Target:** event_target:andorian_empire
    - **Give Technology:**
      - Tech: Phaser Technology Principles
      - Message: **no**
    - **Give Technology:**
      - Tech: Co-Efficient Phasers
      - Message: **no**
    - **For every country:**
      - **Where:**
        - **Any one of:**
          - Has communications with The root scope AND Has communications with The root scope -> The source
          - Is the same as The root scope
          - Is the same as The root scope -> The source
      - Establish Communications No Message: Event Target:AndorianNationalists ColAndor
    - **Create a new fleet:**
      - Name: Andorian Nationalists
      - **Effect:**
        - Transfer ownership to: Target "andorianNationalists colAndor"
        - **Create a new ship:**
          - Name: IGS Shantherin Th'Clane
          - Design: Thris
          - Graphical Culture: Andorian 01
        - **Create a new ship:**
          - Name: IGS Thejal
          - Design: Thris
          - Graphical Culture: Andorian 01
        - **Create a new ship:**
          - Name: IGS Umarev
          - Design: Thris
          - Graphical Culture: Andorian 01
        - **Create a new ship:**
          - Name: IGS Tal Th'Shen
          - Design: Thris
          - Graphical Culture: Andorian 01
        - **Create a new ship:**
          - Name: IGS Shreevas
          - Design: Charal
          - Graphical Culture: Andorian 01
        - **Set Location:**
          - **Target:** root.from.capital_scope
          - +400 Distance
          - +100 Angle
        - **Queue Actions:**
          - Move To: Root.From.Capital Scope
          - Orbit Planet: Root.From.Capital Scope
          - +30 Wait
          - **Effect:**
            - Id: STH Tellarite Story.15.Effect.1
            - **ROOT:**
              - Trigger event [STH_tellarite_story.17](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.17.md)
            - **ROOT -> FROM:**
              - Trigger event [STH_tellarite_story.19](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.19.md)
            - **For every country:**
              - **Where:**
                - Has communications with The root scope
                - Has communications with The root scope -> The source
                - **None of these:**
                  - Is the same as The root scope
                  - Is the same as The root scope -> The source
              - Trigger event [STH_tellarite_story.23](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.23.md)
          - **Effect:**
            - Id: STH Tellarite Story.15.Effect.2
            - Delete Fleet: This
            - **Target "andorianNationalists colAndor":**
              - Destroy country: yes
- **The source -> The capital planet:**
  - **The star system:**
    - **Every Fleet In System:**
      - **Where:**
        - **For any owned ship where:**
          - Ship class is **Starbase**
      - Apply modifier **"Disabled Starbase"** for 480 days
- **The source:**
  - Trigger event [STH_tellarite_story.16](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.16.md)
  - Apply opinion modifier *"triggered_colAndor_attack"* towards Target "triggered colAndor attack"
- **For every country:**
  - **Where:**
    - Has communications with The root scope
    - Has communications with The root scope -> The source
    - **None of these:**
      - Is the same as The root scope
      - Is the same as The root scope -> The source
  - Trigger event [STH_tellarite_story.7](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.7.md)

## Options (1)

1. Worrying!

## Option 1 of 1: Worrying!

Button text key: `STH_tellarite_story.15.a`

## Triggered By (3)

Events that fire this event:

- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.10.md) (`STH_tellarite_story.10`) - via option 4 "Worrying."
- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.13.md) (`STH_tellarite_story.13`) - via option 1 "Unfortunate."
- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.14.md) (`STH_tellarite_story.14`) - via option 1 "This is intolerable!"

## Triggers (5)

Events this event fires:

- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.7.md) (`STH_tellarite_story.7`) - from the event's own effects (not a specific option)
- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.16.md) (`STH_tellarite_story.16`) - from the event's own effects (not a specific option)
- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.17.md) (`STH_tellarite_story.17`) - from the event's own effects (not a specific option)
- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.19.md) (`STH_tellarite_story.19`) - from the event's own effects (not a specific option)
- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.23.md) (`STH_tellarite_story.23`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.1.md) (`STH_tellarite_story.1`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.1.md) (`STH_tellarite_story.1`)
- depth 1: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.2.md) (`STH_tellarite_story.2`)
- depth 2: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.4.md) (`STH_tellarite_story.4`)
- depth 3: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.10.md) (`STH_tellarite_story.10`)
- depth 4: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.15.md) (`STH_tellarite_story.15`) <- **this event**

## Flags set by this event

`andorianNationalists_colAndor`, `colAndorScrollsAttackTellar`, `sth_event_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
