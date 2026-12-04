# Pirate Station Raided

- **Type:** Event
- **ID:** `pirate.25`
- **Listed in:** [Events > pirate](https://www.stnewhorizons.org/ai/events/groups/pirate.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=pirate&selectedEvent=pirate.25](https://www.stnewhorizons.org/events.html?namespace=pirate&selectedEvent=pirate.25)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `pirate` (faction: generic, category: misc, 27 events)
- **Title:** Pirate Station Raided (text key `pirate.25.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_large_explosion` ([image](https://www.stnewhorizons.org/pictures/large_explosion.webp))
- **Source file:** `pirate_events.txt`

## Description

No text of its own (the text is chosen inside the condition below).

**Condition** (this text is used if):

- The \[pirate_slayers.GetName\] has destroyed a pirate station, and recovered its strong room module.
- **If the following is true:**
  - Has origin **Treasure Hunters**
  - Country flag *"has_defeated_black_needle"* is set
- **Then do:**
  - Additionally, we discovered a cache of valuables belonging to former members of the Black Needle.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **5:**
    - Set country flag *"massive_loot"*
    - **Modifier:**
      - `factor = 1.5`
      - Years passed: more than 80
    - **Modifier:**
      - `factor = 1.5`
      - Years passed: more than 100
    - **Modifier:**
      - `factor = 1.5`
      - Years passed: more than 120
    - **Modifier:**
      - `factor = 1.5`
      - Years passed: more than 140
    - **Modifier:**
      - `factor = 1.5`
      - Years passed: more than 160
    - **Modifier:**
      - `factor = 1.5`
      - Years passed: more than 180
    - **Modifier:**
      - `factor = 1.5`
      - Years passed: more than 200
  - **15:**
    - Set country flag *"big_loot"*
    - **Modifier:**
      - `factor = 1.2`
      - Years passed: more than 80
    - **Modifier:**
      - `factor = 1.2`
      - Years passed: more than 100
    - **Modifier:**
      - `factor = 1.2`
      - Years passed: more than 120
    - **Modifier:**
      - `factor = 1.2`
      - Years passed: more than 140
    - **Modifier:**
      - `factor = 1.2`
      - Years passed: more than 160
    - **Modifier:**
      - `factor = 1.2`
      - Years passed: more than 180
    - **Modifier:**
      - `factor = 1.2`
      - Years passed: more than 200
  - **35:**
    - Set country flag *"medium_loot"*
  - **50:**
    - Set country flag *"small_loot"*
    - **Modifier:**
      - `factor = 0.8`
      - Years passed: more than 80
    - **Modifier:**
      - `factor = 0.8`
      - Years passed: more than 100
    - **Modifier:**
      - `factor = 0.8`
      - Years passed: more than 120
    - **Modifier:**
      - `factor = 0.8`
      - Years passed: more than 140
    - **Modifier:**
      - `factor = 0.8`
      - Years passed: more than 160
    - **Modifier:**
      - `factor = 0.8`
      - Years passed: more than 180
    - **Modifier:**
      - `factor = 0.8`
      - Years passed: more than 200

## Options (5)

1. Excellent.
2. Excellent.
3. Excellent.
4. Excellent.
5. Excellent.

## Option 1 of 5: Excellent.

Button text key: `EXCELLENT`

### Shows if

The option is only shown if:

- Country flag *"massive_loot"* is set

### Effects

- **If the following is true:**
  - Years passed: more than 100
- **Then do:**
  - Gain Minerals +1200, Energy Credits +600
- **Otherwise:**
  - Gain Minerals +600, Energy Credits +300
- ***Behind the scenes:***
  - Remove country flag *"massive_loot"*

## Option 2 of 5: Excellent.

Button text key: `EXCELLENT`

### Shows if

The option is only shown if:

- Country flag *"big_loot"* is set

### Effects

- **If the following is true:**
  - Years passed: more than 100
- **Then do:**
  - Gain Minerals +600, Energy Credits +300
- **Otherwise:**
  - Gain Minerals +300, Energy Credits +150
- ***Behind the scenes:***
  - Remove country flag *"big_loot"*

## Option 3 of 5: Excellent.

Button text key: `EXCELLENT`

### Shows if

The option is only shown if:

- Country flag *"medium_loot"* is set

### Effects

- **If the following is true:**
  - Years passed: more than 100
- **Then do:**
  - Gain Minerals +360, Energy Credits +200
- **Otherwise:**
  - Gain Minerals +180, Energy Credits +100
- ***Behind the scenes:***
  - Remove country flag *"medium_loot"*

## Option 4 of 5: Excellent.

Button text key: `EXCELLENT`

### Shows if

The option is only shown if:

- Country flag *"small_loot"* is set

### Effects

- **If the following is true:**
  - Years passed: more than 100
- **Then do:**
  - Gain Minerals +160, Energy Credits +100
- **Otherwise:**
  - Gain Minerals +80, Energy Credits +50
- ***Behind the scenes:***
  - Remove country flag *"small_loot"*

## Option 5 of 5: Excellent.

Button text key: `EXCELLENT`

### Shows if

The option is only shown if:

- **None of these:**
  - Country flag *"massive_loot"* is set
  - Country flag *"big_loot"* is set
  - Country flag *"medium_loot"* is set
  - Country flag *"small_loot"* is set

### Effects

- **If the following is true:**
  - Years passed: more than 100
- **Then do:**
  - Gain Minerals +160, Energy Credits +100
- **Otherwise:**
  - Gain Minerals +80, Energy Credits +50

## Triggered By (1)

Events that fire this event:

- [`pirate.24`](https://www.stnewhorizons.org/ai/events/pirate.24.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`pirate.24`](https://www.stnewhorizons.org/ai/events/pirate.24.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`pirate.24`](https://www.stnewhorizons.org/ai/events/pirate.24.md)
- depth 1: [Pirate Station Raided](https://www.stnewhorizons.org/ai/events/pirate.25.md) (`pirate.25`) <- **this event**
- depth 1: [Rogue Jem'Hadar Station Destroyed](https://www.stnewhorizons.org/ai/events/pirate.28.md) (`pirate.28`)

## Flags set by this event

`big_loot`, `massive_loot`, `medium_loot`, `small_loot`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
