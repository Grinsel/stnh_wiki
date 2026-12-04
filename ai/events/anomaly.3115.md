# Of Fleets Drifting

- **Type:** Event
- **ID:** `anomaly.3115`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3115](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3115)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Of Fleets Drifting (text key `anomaly.3115.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `GFX_evt_federation_fleet` ([image](https://www.stnewhorizons.org/pictures/federation_fleet.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

The \[Root.GetName\] has located the drifting wrecks in the \[From.GetName\] system. Many of the ships referenced in the memorial beacon message have been reduced to dust and ashes over the centuries, but a few still remain remarkably intact.

Between them, six military vessels should have enough engineers to restore the better-preserved hulks to working order.

Consult the Situation Log for details.

## Trigger Conditions

The event can only fire if:

- **The source:**
  - Star flag *"wrecked_fleet_system"* is set
- **The owner:**
  - Event chain *"wrecked_fleet_chain"* is active
  - Country flag *"wrecked_fleet"* is set OR Country flag *"hostile_fleet"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Remove Point Of Interest: Wrecked Fleet Poi
  - Remember this as target *"owner_species"*
- **The source:**
  - Remove star flag *"wrecked_fleet_system"*
  - **Create Ambient Object:**
    - Type: Ancient Battlefield
    - Location: This
  - **Last Created Ambient Object:**
    - Remember this as target *"the_battlefield"*

## Options (1)

1. Most intriguing.

## Option 1 of 1: Most intriguing.

Button text key: `anomaly.3115.a`

### Effects

- **Target "the battlefield":**
  - **Enable special project:**
    - Name: Ancient Alliance Armada
    - Location: This
    - Owner: Root.Owner

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
