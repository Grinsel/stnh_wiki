# New Life

- **Type:** Event
- **ID:** `paragon.563`
- **Listed in:** [Events > paragon](https://www.stnewhorizons.org/ai/events/groups/paragon.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.563](https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.563)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `paragon` (faction: generic, category: misc, 26 events)
- **Title:** New Life (text key `paragon.563.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_tropical` ([image](https://www.stnewhorizons.org/pictures/tropical_planet.webp))
- **Source file:** `paragon_events.txt`

## Description

The death of a \[From.Species.GetName\] is not as final as it appears. Even if the main stem has begun to deteriorate, the roots can be reinvigorated.

After soaking in a special hormone solution, \[From.GetName\]'s remains are carefully buried in the soil of \[burial_planet.GetName\]. The burial site is tended by brood members who patiently await for younglings to sprout on the surface, starting the cycle anew.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - Is a colony
  - Remember this as target *"burial_planet"*

## Options (1)

1. From one life to the next.

## Option 1 of 1: From one life to the next.

Button text key: `paragon.563.a`

### Effects

- **Target "burial planet":**
  - Apply modifier **"Rejuvenation"** for 5 years

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - **Kill leader:**
    - Show Notification: **no**

## Triggered By (1)

Events that fire this event:

- [Death of a Great Leader](https://www.stnewhorizons.org/ai/events/paragon.550.md) (`paragon.550`) - via option 13 "\[From.GetHisHerCap\] story does not have to end here..."

## Event Chain

Part of a chain of 17 events linked by triggering. Chain start: [`paragon.549`](https://www.stnewhorizons.org/ai/events/paragon.549.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`paragon.549`](https://www.stnewhorizons.org/ai/events/paragon.549.md)
- depth 1: [Death of a Great Leader](https://www.stnewhorizons.org/ai/events/paragon.550.md) (`paragon.550`)
- depth 2: [New Life](https://www.stnewhorizons.org/ai/events/paragon.563.md) (`paragon.563`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
