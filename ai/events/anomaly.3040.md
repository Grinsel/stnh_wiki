# Pirate Exiles

- **Type:** Event
- **ID:** `anomaly.3040`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3040](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3040)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Pirate Exiles (text key `anomaly.3040.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_small_space_battle` ([image](https://www.stnewhorizons.org/pictures/small_space_battle.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

What was thought to be a cluster of minerals are the metal hulls of two alien corvettes, stealthily drifting through the asteroid belt.

Science Officer \[Root.GetLeaderName\] established contact, and the two ships are crewed by alleged former pirates, now cast out from their robber-clan. They have heard whispers that \[Root.Owner.GetRulerTitle\] \[Root.Owner.GetRulerName\] of the \[Root.Owner.GetName\] is a champion of the people, and seek asylum.

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Country flag *"story7"* is set
  - **The leader:**
    - Has trait **Champion of the People**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Remember this as target *"owner_country"*

## Options (4)

1. They can make themselves useful.
2. We do not need their services. Take what they have but their lives.
3. The \[Root.Owner.GetName\] will not suffer the existence of their kind.
4. We must deny their asylum claim.

## Option 1 of 4: They can make themselves useful.

Button text key: `anomaly.3040.a`

### Shows if

The option is only shown if:

- **The owner:**
  - **Not:** Has **Fanatic Xenophobe** ethic

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - **Create a new fleet:**
      - Name: NAME Exiled Pirates
      - **Effect:**
        - Transfer ownership to: The previous scope
        - **Create Ship Design:**
          - Design: Yridian Destroyer
        - **Create a new ship:**
          - Graphical Culture: Pirate 01
          - Name: NAME Defaced Gunmouth
          - Design: Last Created Design
          - Prefix: **no**
          - Upgradable: **no**
        - **Create a new ship:**
          - Graphical Culture: Pirate 01
          - Name: NAME Defaced Starflinger
          - Design: Last Created Design
          - Prefix: **no**
          - Upgradable: **no**
        - Set Location: From

## Option 2 of 4: We do not need their services. Take what they have but their lives.

Button text key: `anomaly.3040.b`

### Shows if

The option is only shown if:

- **The owner:**
  - Has **Xenophobe** ethic
  - **Not:** Has **Fanatic Xenophobe** ethic

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Energy Credits
    - `value = 6`
    - `min = 100`
    - `max = 1000`
  - **Give Specimen:**
    - Key: Varon-T Disruptor

## Option 3 of 4: The \[Root.Owner.GetName\] will not suffer the existence of their kind.

Button text key: `anomaly.3040.c`

### Shows if

The option is only shown if:

- **The owner:**
  - Has **Fanatic Xenophobe** ethic

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Influence
    - `value = 6`
    - `min = 40`
    - `max = 100`
- ***Behind the scenes:***
  - **Create a new country:**
    - Name: NAME Exiled Pirates
    - Type: Faction
  - **The newly created country:**
    - **Create a new fleet:**
      - Name: NAME Exiled Pirates
      - **Effect:**
        - Transfer ownership to: The previous scope
        - **Create Ship Design:**
          - Design: Yridian Destroyer
        - **Create a new ship:**
          - Graphical Culture: Pirate 01
          - Name: NAME Outcast Gunmouth
          - Design: Last Created Design
          - Prefix: **no**
        - **Create a new ship:**
          - Graphical Culture: Pirate 01
          - Name: NAME Outcast Starflinger
          - Design: Last Created Design
          - Prefix: **no**
        - Set Location: From
    - **Set Faction Hostility:**
      - Become hostile towards yes

## Option 4 of 4: We must deny their asylum claim.

Button text key: `anomaly.3040.d`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
