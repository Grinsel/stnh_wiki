# Echoes from the Deep

- **Type:** Event
- **ID:** `anomaly.4051`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4051](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4051)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Echoes from the Deep (text key `anomaly.4045.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROMFROM`
- **Picture:** `sth_GFX_evt_metropolis` ([image](https://www.stnewhorizons.org/pictures/metropolis.webp))
- **Source file:** `anomaly_events_5.txt`

## Description

The \[Root.GetName\]'s crew ends their research of \[From.From.GetName\], thankful of finally getting some rest. Sadly there were not any useful finds, but news of the crew being well-treated spreads fast and brings forth many a good word on our homeworld. Being well-rested should also have the crew produce even better results in the long run.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Apply modifier **"Well Rested Scientists"** for 7200 days
- **If the following is true:**
  - **The owner:**
    - Has active modifier **Extremely Positive Media Coverage**
- **Then do:**
  - **The owner:**
    - Remove modifier **"Extremely Positive Media Coverage"**
    - Apply modifier **"Extremely Positive Media Coverage"** for 7200 days
- **If the following is true:**
  - **The owner:**
    - Has active modifier **Very Positive Media Coverage**
- **Then do:**
  - **The owner:**
    - Remove modifier **"Very Positive Media Coverage"**
    - Apply modifier **"Extremely Positive Media Coverage"** for 7200 days
- **If the following is true:**
  - **The owner:**
    - Has active modifier **Positive Media Coverage**
- **Then do:**
  - **The owner:**
    - Remove modifier **"Positive Media Coverage"**
    - Apply modifier **"Very Positive Media Coverage"** for 7200 days
- **If the following is true:**
  - **The owner:**
    - **None of these:**
      - Has active modifier **Extremely Negative Media Coverage**
      - Has active modifier **Very Negative Media Coverage**
      - Has active modifier **Negative Media Coverage**
      - Has active modifier **Positive Media Coverage**
      - Has active modifier **Very Positive Media Coverage**
      - Has active modifier **Extremely Positive Media Coverage**
- **Then do:**
  - **The owner:**
    - Apply modifier **"Positive Media Coverage"** for 7200 days
- **If the following is true:**
  - **The owner:**
    - Has active modifier **Negative Media Coverage**
- **Then do:**
  - **The owner:**
    - Remove modifier **"Negative Media Coverage"**
- **If the following is true:**
  - **The owner:**
    - Has active modifier **Very Negative Media Coverage**
- **Then do:**
  - **The owner:**
    - Remove modifier **"Very Negative Media Coverage"**
    - Apply modifier **"Negative Media Coverage"** for 7200 days
- **If the following is true:**
  - **The owner:**
    - Has active modifier **Extremely Negative Media Coverage**
- **Then do:**
  - **The owner:**
    - Remove modifier **"Extremely Negative Media Coverage"**
    - Apply modifier **"Very Negative Media Coverage"** for 7200 days

## Options (4)

1. The crew's well-being is its own reward.
2. The crew's well-being is its own reward.
3. This is but one way to gain efficiency.
4. This is but one way to gain efficiency.

## Option 1 of 4: The crew's well-being is its own reward.

Button text key: `anomaly.4051.a`

**Tooltip:** *Your Empire gains the Positive Media Coverage and Well Rested Scientists modifiers.* (key `anomaly.4051.a.tooltip`)

### Shows if

The option is only shown if:

- **The owner:**
  - Country flag *"edict_improved_work_environment"* is set

## Option 2 of 4: The crew's well-being is its own reward.

Button text key: `anomaly.4051.a`

**Tooltip:** *Your Empire gains the Positive Media Coverage and Well Rested Scientists modifiers. Gives access to the Improved Working Environment Empire Edict.* (key `anomaly.4051.b.tooltip`)

### Shows if

The option is only shown if:

- **The owner:**
  - **Not:** Country flag *"edict_improved_work_environment"* is set

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Set country flag *"edict_improved_work_environment"*

### Flags set

`edict_improved_work_environment`

## Option 3 of 4: This is but one way to gain efficiency.

Button text key: `anomaly.4051.b`

**Tooltip:** *Your Empire gains the Positive Media Coverage and Well Rested Scientists modifiers.* (key `anomaly.4051.a.tooltip`)

### Shows if

The option is only shown if:

- **The owner:**
  - Country flag *"edict_improved_work_environment"* is set

## Option 4 of 4: This is but one way to gain efficiency.

Button text key: `anomaly.4051.b`

**Tooltip:** *Your Empire gains the Positive Media Coverage and Well Rested Scientists modifiers. Gives access to the Improved Working Environment Empire Edict.* (key `anomaly.4051.b.tooltip`)

### Shows if

The option is only shown if:

- **The owner:**
  - **Not:** Country flag *"edict_improved_work_environment"* is set

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Set country flag *"edict_improved_work_environment"*

### Flags set

`edict_improved_work_environment`

## Triggered By (1)

Events that fire this event:

- [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4045.md) (`anomaly.4045`) - via option 3 "The crew's health comes first."

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4045.md) (`anomaly.4045`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4045.md) (`anomaly.4045`)
- depth 1: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4046.md) (`anomaly.4046`)
- depth 1: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4049.md) (`anomaly.4049`)
- depth 1: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4051.md) (`anomaly.4051`) <- **this event**
- depth 1: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4052.md) (`anomaly.4052`)
- depth 2: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4047.md) (`anomaly.4047`)
- depth 2: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4048.md) (`anomaly.4048`)
- depth 2: [Contact Report: Pre-Sapient Beings](https://www.stnewhorizons.org/ai/events/story.4.md) (`story.4`)
- depth 2: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4050.md) (`anomaly.4050`)
- depth 3: [uplift.6000.name.1](https://www.stnewhorizons.org/ai/events/uplift.6000.md) (`uplift.6000`)

## Flags set by this event

`edict_improved_work_environment`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
