# Smuggler Outpost

- **Type:** Event
- **ID:** `observation.301`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.301](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.301)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** Smuggler Outpost (text key `observation.301.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_smugglers_in_bar` ([image](https://www.stnewhorizons.org/pictures/smugglers_in_bar.webp))
- **Source file:** `observation_events.txt`

## Description

Our observation post above \[pre_ftl_planet.GetName\] has detected an illegal settlement on the \[pre_ftl_planet.GetPlanetHabitat\]'s surface. It appears to be some kind of outpost set up by \[Root.GetSpeciesName\] smugglers and other criminal elements from the \[Root.GetName\].

There have already been isolated incidents where the smugglers came into contact with the native \[GetPreFTLLowerPlural\] - some of which ended in violence. We need to act quickly to contain this situation and remove the criminals before they can cause any more damage.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "pre ftl planet.observation outpost":**
  - Set Event Locked: **yes**
- Remember this as target *"observation_post_owner"*

## Options (1)

1. Clear them out.

## Option 1 of 1: Clear them out.

Button text key: `observation.301.a`

### Effects

- **Target "pre ftl planet":**
  - **Enable special project:**
    - Name: Raid Smuggler Base
    - Location: This
    - Owner: Root
- **Target "pre ftl country":**
  - +30 Add Awareness
- **Observation Breach Effect:**
  - RESOLUTION: Non-Interference Act

## After Effects

Executed after the player has picked an option (whichever it is):

- *We cannot reveal ourselves until these events conclude.*
- *We cannot dismantle our Observation Post until these events conclude.*

## Triggered By (1)

Events that fire this event:

- [`observation.300`](https://www.stnewhorizons.org/ai/events/observation.300.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`observation.300`](https://www.stnewhorizons.org/ai/events/observation.300.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`observation.300`](https://www.stnewhorizons.org/ai/events/observation.300.md)
- depth 1: [Smuggler Outpost](https://www.stnewhorizons.org/ai/events/observation.301.md) (`observation.301`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
