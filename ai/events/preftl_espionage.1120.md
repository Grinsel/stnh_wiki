# \[From.From.GetName\]: War Averted

- **Type:** Event
- **ID:** `preftl_espionage.1120`
- **Listed in:** [Events > preftl_espionage](https://www.stnewhorizons.org/ai/events/groups/preftl-espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl_espionage&selectedEvent=preftl_espionage.1120](https://www.stnewhorizons.org/events.html?namespace=preftl_espionage&selectedEvent=preftl_espionage.1120)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `preftl_espionage` (faction: generic, category: misc, 21 events)
- **Title:** \[From.From.GetName\]: War Averted (text key `observation.3133.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROM`
- **Picture:** `GFX_evt_galactic_senate` ([image](https://www.stnewhorizons.org/pictures/galactic_senate.webp))
- **Source file:** `first_contact_dlc_espionage_events.txt`

## Description

With the support of the \[Root.GetName\] in orbit, our infiltration cells managed to avert a global nuclear war on \[From.from.GetName\] at the last moment. Several \[From.From.Owner.GetSpeciesName\] world leaders - having been replaced by our own disguised operatives - have called for nuclear disarmament and improved international relations.

With the situation defused, the influence of our covert agents has actually been increased. This entire situation may end up working to our advantage.

## Trigger Conditions

The event can only fire if:

- Target "prelude to war country" exists
- **Target "prelude to war planet":**
  - Has Observation Outpost: **yes**

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 18`
    - `min = 350`
    - `max = 100000`
- ***Behind the scenes:***
  - **Target "prelude to war country":**
    - Remove country flag *"ongoing_preftl_espionage_chain"*

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
