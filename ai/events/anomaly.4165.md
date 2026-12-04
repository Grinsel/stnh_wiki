# Teachings of Warriors

- **Type:** Event
- **ID:** `anomaly.4165`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4165](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4165)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Teachings of Warriors (text key `anomaly.4165.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `GFX_evt_alien_ruins` ([image](https://www.stnewhorizons.org/pictures/alien_ruins.webp))
- **Source file:** `anomaly_events_5.txt`

## Description

Across the barren fields of \[From.GetName\] there are indications of old battles being fought. Beneath the lifeless ground our researchers on the \[Root.GetName\] have found bones, metallic shards and, most surprisingly, a container filled with documents.

If we send the documents to our homeworld for translation we could potentially learn more about this war and who fought in it. It would also be possible to simply sell them off as antiques.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"masters_writings_war_found"*
  - **Pick a random owned planet:**
    - **Where:**
      - Is the capital world
    - Remember this as target *"HomePlanet"*

## Options (2)

1. Send it to our homeworld for research.
2. Sell it to a private collector.

## Option 1 of 2: Send it to our homeworld for research.

Button text key: `RESEARCHIT`

### Effects

- **Target "HomePlanet":**
  - **Enable special project:**
    - Name: Translating Warrior's Texts
    - Owner: Root
    - Location: This

## Option 2 of 2: Sell it to a private collector.

Button text key: `anomaly.4135.b`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Energy Credits
    - `value = 18`
    - `min = 250`
    - `max = 5000`

## Flags set by this event

`masters_writings_war_found`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
