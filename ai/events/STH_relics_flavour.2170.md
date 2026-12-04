# Starship Crash Site

- **Type:** Event
- **ID:** `STH_relics_flavour.2170`
- **Listed in:** [Events > STH_relics_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-relics-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2170](https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2170)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relics_flavour` (faction: generic, category: misc, 98 events)
- **Title:** Starship Crash Site (text key `STH_relics_flavour.2170.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_crash_landing` ([image](https://www.stnewhorizons.org/pictures/crash_landing.webp))
- **Source file:** `STH_relics_flavour.txt`

## Description

Our extraction teams working at the site of our crashed starship have managed to uncover some previously unfound research held in the memory banks of the ships, which has not yet been uploaded to command at the time of the crash.

All data has now been sent back to \[root.capital_scope.GetName\].

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Not all of these:**
    - Country flag *"generations_relic_1"* is set
    - Country flag *"generations_relic_2"* is set
    - Country flag *"generations_relic_3"* is set
- **Then do:**
  - Set country flag *"generations_relic_1"*
- **If the following is true:**
  - Country flag *"generations_relic_1"* is set
- **Then do:**
  - Remove country flag *"generations_relic_1"*
  - Set country flag *"generations_relic_2"*
- **If the following is true:**
  - Country flag *"generations_relic_2"* is set
- **Then do:**
  - Remove country flag *"generations_relic_2"*
  - Set country flag *"generations_relic_3"*

## Options (1)

1. Proceed.

## Option 1 of 1: Proceed.

Button text key: `STH_relics_flavour.2170.a`

### Effects

- **Randomly choose one of:**
  - **10:**
    - **The owner:**
      - Small Scaling Unity Reward: **yes**
  - **10:**
    - **The owner:**
      - **Small Scaling Research Reward:**
        - Research Type: Engineering Research
  - **7:**
    - **The owner:**
      - Medium Scaling Unity Reward: **yes**
  - **7:**
    - **The owner:**
      - **Medium Scaling Research Reward:**
        - Research Type: Engineering Research
  - **3:**
    - **The owner:**
      - Large Scaling Unity Reward: **yes**
  - **73:**
    - **The owner:**
      - **Large Scaling Research Reward:**
        - Research Type: Engineering Research
- **If the following is true:**
  - Country flag *"generations_relic_3"* is set
- **Then do:**
  - Trigger event [STH_relics_flavour.2171](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2171.md) after 15 days

### Triggers events

- [Remove Starship Wreckage](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2171.md) (`STH_relics_flavour.2171`)

## Triggers (1)

Events this event fires:

- [Remove Starship Wreckage](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2171.md) (`STH_relics_flavour.2171`) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Starship Crash Site](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2170.md) (`STH_relics_flavour.2170`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Starship Crash Site](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2170.md) (`STH_relics_flavour.2170`) <- **this event**
- depth 1: [Remove Starship Wreckage](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2171.md) (`STH_relics_flavour.2171`)

## Flags set by this event

`generations_relic_1`, `generations_relic_2`, `generations_relic_3`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
