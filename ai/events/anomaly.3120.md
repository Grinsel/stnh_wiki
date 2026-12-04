# Of Pirates Destroyed

- **Type:** Event
- **ID:** `anomaly.3120`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3120](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3120)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Of Pirates Destroyed (text key `anomaly.3120.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfrom`
- **Picture:** `GFX_evt_small_space_battle` ([image](https://www.stnewhorizons.org/pictures/small_space_battle.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

The threat is ended. We might, at least, be able to make some use of the ancient technology the pirates plundered.

## Trigger Conditions

The event can only fire if:

- The source exists
- **The source:**
  - **Has Relation Flag:**
    - Who: Root
    - Flag: Wrecker Relation
- **The source (3rd level):**
  - Fleet flag *"wrecker_base_flag"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - **Remove Relation Flag:**
    - Who: Root
    - Flag: Wrecker Relation
  - Destroy country: yes
- **If the following is true:**
  - **Not:** Has researched **Planetary Scale Construction**
- **Then do:**
  - Set country flag *"goodies"*

## Options (2)

1. But questions remain...
2. But questions remain...

## Option 1 of 2: But questions remain...

Button text key: `anomaly.3120.a`

### Shows if

The option is only shown if:

- **Not:** Country flag *"goodies"* is set

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Minerals
  - `value = 12`
  - `min = 150`
  - `max = 2000`
- Pop Lcluster Event: **yes**

## Option 2 of 2: But questions remain...

Button text key: `anomaly.3120.b`

### Shows if

The option is only shown if:

- Country flag *"goodies"* is set

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Minerals
  - `value = 12`
  - `min = 150`
  - `max = 2000`
- **If the following is true:**
  - Has Tech Option: Planetary Scale Construction
- **Then do:**
  - **Add Tech Progress:**
    - Tech: Planetary Scale Construction
    - +0.9 Progress
- **Otherwise:**
  - Add Research Option: Planetary Scale Construction
  - **Add Tech Progress:**
    - Tech: Planetary Scale Construction
    - +0.6 Progress
- Pop Lcluster Event: **yes**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Flags set by this event

`goodies`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
