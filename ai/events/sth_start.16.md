# Warning! Non-Delta Quadrant race selected!

- **Type:** Event
- **ID:** `sth_start.16`
- **Listed in:** [Events > sth_start](https://www.stnewhorizons.org/ai/events/groups/sth-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.16](https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.16)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_start` (faction: generic, category: misc, 67 events)
- **Title:** none in the event data; the wiki's event list names it after the localisation key `sth_start.16.name`
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_start.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "sth_start.16"*
- **If the following is true:**
  - Is player-controlled
- **Then do:**
  - **Every Controlled Fleet:**
    - **Where:**
      - Ship size is **Construction Ship** OR Ship size is **Science Ship**
    - Set Location: Root.Capital Star
- **If the following is true:**
  - Is Earth Or Ufp Story Empire: **yes**
- **Then do:**
  - **The capital planet:**
    - **The star system:**
      - **Every Fleet In System:**
        - **Where:**
          - **For any owned ship where:**
            - Ship class is **Starbase**
        - Remember this as target *"starbaseFleet"*
        - **Every Owned Ship:**
          - **Where:**
            - Ship class is **Starbase**
          - Set ship flag *"starbaseFleet"*
          - Remember this as target *"starbaseFleet"*
          - Rename to **"Earth Spacedock"**
  - Set variable *"starbaseCount"* = 1
- **If the following is true:**
  - Is a normal country
  - Is Nomadic: **no**
  - **Not:** Country flag *"united_earth"* is set
- **Then do:**
  - **Create a new fleet:**
    - **Effect:**
      - Transfer ownership to: The previous scope
      - Set Location: Prev.Capital Scope
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Construction Ship
        - Graphical Culture: Prev
        - Prefix: **yes**
  - **Create a new fleet:**
    - **Effect:**
      - Transfer ownership to: The previous scope
      - Set Location: Prev.Capital Scope
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Science Ship
        - Graphical Culture: Prev
        - Prefix: **yes**
      - **The owner:**
        - **Create a new leader:**
          - Name:
          - Species: Owner Species
          - Class: Scientist
          - Skill:
          - **Traits:**
            - Trait: Carefree
      - Assign leader: last_created_leader
- **If the following is true:**
  - Country flag *"united_earth"* is set
  - Sth Mirror Maps: **no**
- **Then do:**
  - **Create a new fleet:**
    - **Effect:**
      - Transfer ownership to: The previous scope
      - Set Location: Prev.Capital Scope
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Construction Ship
        - Graphical Culture: Prev
        - Prefix: **yes**
  - **Create a new fleet:**
    - **Effect:**
      - Transfer ownership to: The previous scope
      - Set Location: Prev.Capital Scope
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Science Ship
        - Graphical Culture: Prev
        - Prefix: **yes**
      - **The owner:**
        - **Create a new leader:**
          - Name:
          - Species: Owner Species
          - Class: Scientist
          - Skill:
          - Randomize Traits: **yes**
      - Assign leader: last_created_leader
  - **If the following is true:**
    - Is Tng Era: **no**
    - **None of the following:**
      - **For any owned fleet where:**
        - Fleet flag *"USS_Franklin"* is set
  - **Then do:**
    - **Pick a random owned ship:**
      - **Where:**
        - Ship size is **Science Ship**
      - Rename to **"Franklin"**
      - **The fleet:**
        - Rename to **"Franklin"**
        - Set fleet flag *"USS_Franklin"*
- **If the following is true:**
  - Country flag *"terran_empire"* is set
  - Sth Mirror Maps: **yes**
- **Then do:**
  - **Create a new fleet:**
    - **Effect:**
      - Transfer ownership to: The previous scope
      - Set Location: Prev.Capital Scope
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Construction Ship
        - Graphical Culture: Prev
        - Prefix: **yes**
  - **Create a new fleet:**
    - **Effect:**
      - Transfer ownership to: The previous scope
      - Set Location: Prev.Capital Scope
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Science Ship
        - Graphical Culture: Prev
        - Prefix: **yes**
      - **The owner:**
        - **Create a new leader:**
          - Name:
          - Species: Owner Species
          - Class: Scientist
          - Skill:
          - Randomize Traits: **yes**
      - Assign leader: last_created_leader
  - **Create a new fleet:**
    - **Effect:**
      - Transfer ownership to: The previous scope
      - Set Location: Prev.Capital Scope
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Science Ship
        - Graphical Culture: Prev
        - Prefix: **yes**
      - **The owner:**
        - **Create a new leader:**
          - Name:
          - Species: Owner Species
          - Class: Scientist
          - Skill:
          - Randomize Traits: **yes**
      - Assign leader: last_created_leader
  - **If the following is true:**
    - **None of the following:**
      - **For any owned fleet where:**
        - Fleet flag *"ISS_Franklin"* is set
  - **Then do:**
    - **Pick a random owned ship:**
      - **Where:**
        - Ship size is **Science Ship**
      - Rename to **"Franklin"**
      - **The fleet:**
        - Rename to **"Franklin"**
        - Set fleet flag *"ISS_Franklin"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_game_start_country`

## Flags set by this event

`ISS_Franklin`, `starbaseFleet`, `USS_Franklin`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
