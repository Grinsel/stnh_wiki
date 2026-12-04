# paragon_2.1110

- **Type:** Event
- **ID:** `paragon_2.1110`
- **Listed in:** [Events > paragon_2](https://www.stnewhorizons.org/ai/events/groups/paragon-2.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=paragon_2&selectedEvent=paragon_2.1110](https://www.stnewhorizons.org/events.html?namespace=paragon_2&selectedEvent=paragon_2.1110)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `paragon_2` (faction: generic, category: misc, 5 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `paragon_events_2.txt`

## Trigger Conditions

The event can only fire if:

- **For any owned leader where:**
  - Has trait **\[triggered_salvager_name\]** OR Has trait **Salvager 2** OR Has trait **Salvager 3** OR Has trait **Master Salvager**
  - The star system exists
  - **The star system:**
    - Is the same as The source -> The star system

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Salvage Ships From Debris:**
  - CHANCE: Value:Country Salvage Ships From Debris Chance

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_debris_researched`
- `on_debris_scavenged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
