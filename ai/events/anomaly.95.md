# Important to Someone Else

- **Type:** Event
- **ID:** `anomaly.95`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.95](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.95)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Important to Someone Else (text key `anomaly.95.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_mining_station` ([image](https://www.stnewhorizons.org/pictures/mining_station.webp))
- **Source file:** `anomaly_events_3.txt`

## Description

An aluminum plaque is found drifting among the detritus around \[From.GetName\], its anodized surface standing out from the metal debris surrounding it. It depicts two ridiculous-looking mammalian figures and some rather tasteless geometric shapes.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days
- ***Behind the scenes:***
  - **The owner:**
    - Set country flag *"found_pioneer"*

## Options (3)

1. It might make a good coaster for my drink.
2. Decipher the plaque.
3. I'm sure someone would be willing to pay for it.

## Option 1 of 3: It might make a good coaster for my drink.

Button text key: `anomaly.95.a`

### Shows if

The option is only shown if:

- **The owner:**
  - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Influence
    - `value = 6`
    - `min = 40`
    - `max = 100`

## Option 2 of 3: Decipher the plaque.

Button text key: `anomaly.95.b`

**Tooltip:** *Adds the coordinates of the Sol system to the Situation Log.* (key `anomaly.95.b.tooltip`)

### Shows if

The option is only shown if:

- **Any System:**
  - **Any one of:**
    - Star flag *"com_sol"* is set
    - Star flag *"nuked_sol"* is set
    - **All of:**
      - Star flag *"primitive_sol"* is set
      - **Any System Planet:**
        - The owner exists
        - **The owner:**
          - Country flag *"humans_early_space_age"* is set

### Effects

- **The leader:**
  - +200 Add Experience
- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Engineering Research
    - `value = 24`
    - `min = 500`
    - `max = 1000000`
  - **Begin event chain:**
    - Event Chain: Find Sol Chain
    - **Target:** this
- ***Behind the scenes:***
  - **Pick a random system:**
    - **Where:**
      - **Any one of:**
        - Star flag *"com_sol"* is set
        - Star flag *"nuked_sol"* is set
        - **All of:**
          - Star flag *"primitive_sol"* is set
          - **Any System Planet:**
            - The owner exists
            - **The owner:**
              - Country flag *"humans_early_space_age"* is set
    - Remember this as target *"earf"*
    - Set star flag *"sol_target"*
  - **The owner:**
    - Set country flag *"sol_search"*
    - **Create a point of interest:**
      - Id: Sol.1
      - Name: The Sun
      - Desc: Whatever beings sent the artifact into space seem to have originated here. It would be prudent to investigate.
      - Event Chain: Find Sol Chain
      - Location: Event Target:Earf

### Flags set

`sol_search`, `sol_target`

## Option 3 of 3: I'm sure someone would be willing to pay for it.

Button text key: `anomaly.95.c`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Engineering Research
    - `value = 24`
    - `min = 500`
    - `max = 1000000`

## Triggers (1)

Events this event fires:

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Important to Someone Else](https://www.stnewhorizons.org/ai/events/anomaly.95.md) (`anomaly.95`) <- **this event**

## Flags set by this event

`found_pioneer`, `sol_search`, `sol_target`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
