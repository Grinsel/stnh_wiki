# Rogue Jem'Hadar Station Destroyed

- **Type:** Event
- **ID:** `pirate.28`
- **Listed in:** [Events > pirate](https://www.stnewhorizons.org/ai/events/groups/pirate.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=pirate&selectedEvent=pirate.28](https://www.stnewhorizons.org/events.html?namespace=pirate&selectedEvent=pirate.28)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `pirate` (faction: generic, category: misc, 27 events)
- **Title:** Rogue Jem'Hadar Station Destroyed (text key `pirate.28.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_jemHadarFighter2` ([image](https://www.stnewhorizons.org/pictures/jemHadarFighter2.webp))
- **Source file:** `pirate_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The \[From.From.GetName\] has destroyed a rogue Jem'Hadar station in the \[From.From.GetStarName\] system, and recovered its munitions store.

The heresy has been cleansed.

**Condition** (this text is used if):

- Country flag *"the_dominion"* is set

## Description variant 2 of 2

The \[From.From.GetName\] has destroyed a rogue Jem'Hadar station in the \[From.From.GetStarName\] system, and recovered its munitions store.

The heresy has been cleansed.

**Condition** (this text is used if):

- **Not:** Country flag *"the_dominion"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **15:**
    - Set country flag *"big_loot"*
  - **35:**
    - Set country flag *"medium_loot"*
  - **50:**
    - Set country flag *"small_loot"*

## Options (4)

1. Excellent.
2. Excellent.
3. Excellent.
4. Excellent.

## Option 1 of 4: Excellent.

Button text key: `EXCELLENT`

### Shows if

The option is only shown if:

- Country flag *"big_loot"* is set

### Effects

- Gain Minerals +300, Energy Credits +150
- ***Behind the scenes:***
  - Remove country flag *"big_loot"*

## Option 2 of 4: Excellent.

Button text key: `EXCELLENT`

### Shows if

The option is only shown if:

- Country flag *"medium_loot"* is set

### Effects

- Gain Minerals +180, Energy Credits +100
- ***Behind the scenes:***
  - Remove country flag *"medium_loot"*

## Option 3 of 4: Excellent.

Button text key: `EXCELLENT`

### Shows if

The option is only shown if:

- Country flag *"small_loot"* is set

### Effects

- Gain Minerals +80, Energy Credits +50
- ***Behind the scenes:***
  - Remove country flag *"small_loot"*

## Option 4 of 4: Excellent.

Button text key: `EXCELLENT`

### Shows if

The option is only shown if:

- **None of these:**
  - Country flag *"big_loot"* is set
  - Country flag *"medium_loot"* is set
  - Country flag *"small_loot"* is set

### Effects

- Small Economy Bundle: **yes**

## Triggered By (1)

Events that fire this event:

- [`pirate.24`](https://www.stnewhorizons.org/ai/events/pirate.24.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`pirate.24`](https://www.stnewhorizons.org/ai/events/pirate.24.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`pirate.24`](https://www.stnewhorizons.org/ai/events/pirate.24.md)
- depth 1: [Pirate Station Raided](https://www.stnewhorizons.org/ai/events/pirate.25.md) (`pirate.25`)
- depth 1: [Rogue Jem'Hadar Station Destroyed](https://www.stnewhorizons.org/ai/events/pirate.28.md) (`pirate.28`) <- **this event**

## Flags set by this event

`big_loot`, `medium_loot`, `small_loot`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
