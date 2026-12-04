# timeline.56

- **Type:** Event
- **ID:** `timeline.56`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.56](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.56)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `timeline` (faction: generic, category: misc, 64 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `timeline_events.txt`

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - **The source:**
    - Is the same species as This scope
    - Has origin **Lost Colony**
    - Country type is **Fail text**
    - **Not:** Country flag *"lost_colony_found_homeworld"* is set
  - **This scope:**
    - Is the same species as The source
    - Has origin **Lost Colony**
    - Country type is **Fail text**
    - **Not:** Country flag *"lost_colony_found_homeworld"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **The source:**
    - Has origin **Lost Colony**
- **Then do:**
  - **The source:**
    - Set country flag *"lost_colony_found_homeworld"*
    - Remember this as target *"this_country"*
    - **Add Timeline Event:**
      - Type: Timeline Origin Specific
      - Override Id: Timeline Lost Colony Found Homeworld Sender
      - Override Tooltip: Homeworld Discovered Origin Event We have made contact with the civilization that birthed our lost colony. Though time and distance have shaped us into something new, our origins are now clear. The echoes of our shared past will guide our future.
      - **Override Types:**
      - **Override Text:**
        - text:TIMELINE_EVENT_LOST_COLONY
      - **Override Texture:**
        - background:GFX_origin_lost_colony
      - **Targets:**
- **Otherwise:**
  - **This scope:**
    - Set country flag *"lost_colony_found_homeworld"*
    - Remember this as target *"this_country"*
    - **Add Timeline Event:**
      - Type: Timeline Origin Specific
      - Override Id: Timeline Lost Colony Found Homeworld Receiver
      - Override Tooltip: Homeworld Discovered Origin Event We have made contact with the civilization that birthed our lost colony. Though time and distance have shaped us into something new, our origins are now clear. The echoes of our shared past will guide our future.
      - **Override Types:**
      - **Override Text:**
        - text:TIMELINE_EVENT_LOST_COLONY
      - **Override Texture:**
        - background:GFX_origin_lost_colony
      - **Targets:**

## Flags set by this event

`lost_colony_found_homeworld`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
