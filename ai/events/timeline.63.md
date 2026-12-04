# timeline.63

- **Type:** Event
- **ID:** `timeline.63`
- **Listed in:** [Events > timeline](https://www.stnewhorizons.org/ai/events/groups/timeline.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.63](https://www.stnewhorizons.org/events.html?namespace=timeline&selectedEvent=timeline.63)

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

- Country type is **Fail text**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"this_country"*
- **Add Timeline Event:**
  - Type: Timeline Crisis
  - Override Id: Timeline Great Khan
  - Override Tooltip: Great Khan Crisis Event A new warlord has united the fragmented marauder clans, forging them into a relentless horde. With plasma and carbon fiber, the Great Khan sweeps across the galaxy, toppling empires and enslaving worlds. Fleets crumble before their might, as the once-lawless raiders now rally with terrifying purpose. The age of plunder is over. This is conquest.
  - **Override Types:**
  - **Override Text:**
    - text:TIMELINE_EVENT_CRISIS_GREAT_KHAN
  - **Override Texture:**
    - background:GFX_evt_khan_throne_room
  - **Targets:**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
