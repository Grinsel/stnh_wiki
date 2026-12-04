# Of Fleets Commandeered

- **Type:** Event
- **ID:** `anomaly.3116`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3116](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3116)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Of Fleets Commandeered (text key `anomaly.3116.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfrom`
- **Picture:** `GFX_evt_federation_fleet` ([image](https://www.stnewhorizons.org/pictures/federation_fleet.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

The ancient rag-tag armada has been partially resurrected, although the dispatched engineers cannot agree on exactly how this feat was accomplished.

The vessels have been commissioned into the \[Root.GetSpeciesAdj\] fleets.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Add Event Chain Counter:**
  - Event Chain: Wrecked Fleet Chain
  - Counter: Battlefield Investigated
  - `amount = 1`
- Remember this as target *"owner_species"*
- **Create a new fleet:**
  - Name: NAME Main Forces
  - **Effect:**
    - Transfer ownership to: The root scope
    - **Create Ship Design:**
      - Design: NAME Persistent
    - **Create a new ship:**
      - Name:
      - Design: Last Created Design
    - **Create Ship Design:**
      - Design: NAME Starfang
    - **Create a new ship:**
      - Name:
      - Design: Last Created Design
    - **Create Ship Design:**
      - Design: NAME Voidstalker
    - **Create a new ship:**
      - Name:
      - Design: Last Created Design
    - **Create a new ship:**
      - Name:
      - Design: Last Created Design
    - **Create Ship Design:**
      - Design: NAME Seeker
    - **Create a new ship:**
      - Name:
      - Design: Last Created Design
    - **Create Ship Design:**
      - Design: NAME Sword
    - **Create a new ship:**
      - Name:
      - Design: Last Created Design
    - Set Location: Fromfrom
    - Set fleet flag *"wrecked_fleet"*
- **The source's source:**
  - Destroy Ambient Object: This

## Options (1)

1. OK

## Option 1 of 1: OK

Button text key: `OK`

**Tooltip:** *The Ancient Alliance fleet is restored.* (key `anomaly.3116.a.tooltip`)

### Effects

- End event chain: *"wrecked_fleet_chain"*

## Flags set by this event

`wrecked_fleet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
