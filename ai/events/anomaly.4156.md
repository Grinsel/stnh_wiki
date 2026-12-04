# Beneath the Battlefield

- **Type:** Event
- **ID:** `anomaly.4156`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4156](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4156)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Beneath the Battlefield (text key `anomaly.4155.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfromfrom`
- **Picture:** `GFX_evt_archaeological_dig` ([image](https://www.stnewhorizons.org/pictures/archaeological_dig.webp))
- **Source file:** `anomaly_events_5.txt`

## Description

With the beasts removed, we could access the vault. Inside it lay a headquarter of sorts, a last refuge for a dying world's leaders.

The vault is filled with destroyed equipment and decomposed corpses. The only thing of interest being a container, which potentially holds something of importance.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Pick a random owned planet:**
    - **Where:**
      - Is the capital world
    - Remember this as target *"HomePlanet"*

## Options (2)

1. Send it to our homeworld for research.
2. Only study the vault to avoid risks.

## Option 1 of 2: Send it to our homeworld for research.

Button text key: `RESEARCHIT`

### Effects

- **Target "HomePlanet":**
  - **Enable special project:**
    - Name: Cracking it Open
    - Owner: Root
    - Location: This

## Option 2 of 2: Only study the vault to avoid risks.

Button text key: `anomaly.4156.b`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Influence
    - `value = 18`
    - `min = 125`
    - `max = 250`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
