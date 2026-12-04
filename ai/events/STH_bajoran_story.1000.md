# Explore the Denorios Belt

- **Type:** Event
- **ID:** `STH_bajoran_story.1000`
- **Listed in:** [Events > STH_bajoran_story](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.1000](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.1000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_bajoran_story` (faction: bajoran, category: story, 44 events)
- **Title:** Explore the Denorios Belt (text key `STH_bajoran_story.1000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_bajoranWormhole_1` ([image](https://www.stnewhorizons.org/pictures/bajoranWormhole1.webp))
- **Source file:** `STH_bajoran_story_events.txt`

## Description

Severe neutrino disturbances have been detected in the region of the \[bajoran_system.GetName\]'s Denorios Belt. \[Root.GetName\] scientists urge the dispatch of a scientific mission to study the anomalies.

## Trigger Conditions

The event can only fire if:

- Is not an Assimilator
- Global flag *"bajoran_wormhole"* is set
- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - **Not:** Global flag *"STH_canon_mode_on"* is set
    - Years passed: more than 130
  - **All of:**
    - Global flag *"STH_canon_mode_on"* is set
    - Is Tng Era: **no**
    - Years passed: at least 212
  - **All of:**
    - Has Tng Era Scenario: **yes**
    - Years passed: more than 68
- Target "bajoran system" exists
- Target "idran system" exists
- **Any Galaxy Planet:**
  - **The star system:**
    - Is the same as Target "bajoran system"
- **None of these:**
  - Has Special Project: Explore the Denorios Belt
  - Has Special Project: Explore the Denorios Belt
- **Target "bajoran system":**
  - **Not:** Has Natural Wormhole:
  - **Any System Ambient Object:**
    - Has Ambient Object Flag: Denorios Belt

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random system:**
  - **Where:**
    - Star flag *"bajoran_homeworld"* is set
  - Remember this as target *"bajoran_system"*

## Options (2)

1. Dispatch a shuttle.
2. Sensor ghosts are not our concern.

## Option 1 of 2: Dispatch a shuttle.

Button text key: `STH_bajoran_story.1000.a`

### Effects

- **Pick a random system:**
  - **Where:**
    - Star flag *"bajoran_homeworld"* is set
  - **Random System Ambient Object:**
    - **Where:**
      - Has Ambient Object Flag: Denorios Belt Target
    - Remember this as target *"denorios_belt_object"*
- **If the following is true:**
  - **For any country where:**
    - Country flag *"united_federation_of_planets"* is set
    - Is player-controlled
    - **For any owned leader where:**
      - Leader Class: Legendary Leader
- **Then do:**
  - **Enable special project:**
    - Name: Explore the Denorios Belt
    - Owner: Root
    - Location: Event Target:Denorios Belt Object
- **If the following is true:**
  - **For any country where:**
    - Country flag *"united_federation_of_planets"* is set
    - Is player-controlled
    - **None of the following:**
      - **For any owned leader where:**
        - Leader Class: Legendary Leader
- **Then do:**
  - **Enable special project:**
    - Name: Explore the Denorios Belt
    - Owner: Root
    - Location: Event Target:Denorios Belt Object
- **Otherwise:**
  - **Enable special project:**
    - Name: Explore the Denorios Belt
    - Owner: Root
    - Location: Event Target:Denorios Belt Object
  - ***Behind the scenes:***
    - **If the following is true:**
      - Is AI-controlled
    - **Then do:**
      - **Create a new leader:**
        - Class: Scientist
        - Species: Event Target:BajoranSpecies
        - Name: Kira Nerys
        - +3 Skill
        - **Traits:**
          - Trait: Spark of Genius
          - Trait: Expertise: Materials
      - **The newly created leader:**
        - Set Gender: Female
      - **Create a new fleet:**
        - Name: Bajoran Scout
      - **The newly created fleet:**
        - Transfer ownership to: The root scope
        - **Create a new ship:**
          - Name: Bajoran Scout
          - Random Existing Design: Science Ship
          - Graphical Culture: Root
          - Prefix: **no**
        - Assign leader: last_created_leader
        - Set Location: Event Target:Denorios Belt Object
  - **If the following is true:**
    - **For any country where:**
      - Country flag *"united_federation_of_planets"* is set
      - Is AI-controlled
    - **For any country where:**
      - Country flag *"bajoran_republic"* is set
      - Is AI-controlled
  - **Then do:**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"united_federation_of_planets"* is set
        - Is AI-controlled
      - **Pick a random owned fleet:**
        - **Where:**
          - Ship class is **Science Ship**
        - **Fleet Action Research Special Project:**
          - Special Project: Explore the Denorios Belt
          - **Target:** event_target:denorios_belt_object

## Option 2 of 2: Sensor ghosts are not our concern.

Button text key: `STH_bajoran_story.1000.b`

### Requires

The option can only be picked if:

- Is player-controlled

## After Effects

Executed after the player has picked an option (whichever it is):

- *Log: "STH_bajoran_story.1000 ended"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_decade_pulse_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
