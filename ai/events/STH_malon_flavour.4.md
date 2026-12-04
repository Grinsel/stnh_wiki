# Theta Radiation ready to be dumped

- **Type:** Event
- **ID:** `STH_malon_flavour.4`
- **Listed in:** [Events > STH_malon_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-malon-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_malon_flavour&selectedEvent=STH_malon_flavour.4](https://www.stnewhorizons.org/events.html?namespace=STH_malon_flavour&selectedEvent=STH_malon_flavour.4)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_malon_flavour` (faction: generic, category: misc, 17 events)
- **Title:** Theta Radiation ready to be dumped (text key `STH_malon_flavour.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_malonFreighe2` ([image](https://www.stnewhorizons.org/pictures/malon2.webp))
- **Source file:** `STH_malon_flavour_events.txt`

## Description

Our waste management collection experts have collected their hazardous cargo ready for it to be dumped and become someone else's problem. Our experts have identified three potential targets to deposit the waste, the first is within our own borders and is the safest option. The second two lie within the territory of other empires, this increases the risk of getting caught but the financial rewards are that much higher.

## Trigger Conditions

The event can only fire if:

- Country flag *"malon_sanctity"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random system:**
  - **Where:**
    - Is owned by The root scope
  - Set star flag *"dumping_location_1"* (800 days)
  - Remember this as target *"dumping_location_1"*
- **Pick a random system:**
  - **Where:**
    - **Not:** Is owned by The root scope
    - Has an owner
    - Has Access Fleet: Root
  - Set star flag *"dumping_location_2"* (800 days)
  - Remember this as target *"dumping_location_2"*
- **Pick a random system:**
  - **Where:**
    - **Not:** Is owned by The root scope
    - Has Access Fleet: Root
    - **Not:** Star flag *"dumping_location_2"* is set
  - Set star flag *"dumping_location_3"* (800 days)
  - Remember this as target *"dumping_location_3"*

## Options (4)

1. Dump radiation at \[dumping_location_1.GetName\].
2. Dump radiation at \[dumping_location_2.GetName\].
3. Dump radiation at \[dumping_location_3.GetName\].
4. Reconsider.

## Option 1 of 4: Dump radiation at \[dumping_location_1.GetName\].

Button text key: `STH_malon_flavour.4.a`

### Effects

- **Enable special project:**
  - Name: Waste Collection
  - Location: Event Target:Dumping Location 1
- Gain Influence -10
- ***Behind the scenes:***
  - **Pick a random system:**
    - **Where:**
      - Star flag *"dumping_location_2"* is set
    - Remove star flag *"dumping_location_2"*
  - **Pick a random system:**
    - **Where:**
      - Star flag *"dumping_location_3"* is set
    - Remove star flag *"dumping_location_3"*

## Option 2 of 4: Dump radiation at \[dumping_location_2.GetName\].

Button text key: `STH_malon_flavour.4.b`

### Effects

- **Enable special project:**
  - Name: Waste Collection
  - Location: Event Target:Dumping Location 2
- **Pick a random system:**
  - **Where:**
    - Star flag *"dumping_location_2"* is set
    - Has an owner
  - **The owner:**
    - Set country flag *"wasted_dump_target"* (1500 days)
- ***Behind the scenes:***
  - **Pick a random system:**
    - **Where:**
      - Star flag *"dumping_location_1"* is set
    - Remove star flag *"dumping_location_1"*
  - **Pick a random system:**
    - **Where:**
      - Star flag *"dumping_location_3"* is set
    - Remove star flag *"dumping_location_3"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`

### Flags set

`wasted_dump_target`

## Option 3 of 4: Dump radiation at \[dumping_location_3.GetName\].

Button text key: `STH_malon_flavour.4.c`

### Effects

- **Enable special project:**
  - Name: Waste Collection
  - Location: Event Target:Dumping Location 3
- **Pick a random system:**
  - **Where:**
    - Star flag *"dumping_location_3"* is set
    - Has an owner
  - **The owner:**
    - Set country flag *"wasted_dump_target"* (1500 days)
- ***Behind the scenes:***
  - **Pick a random system:**
    - **Where:**
      - Star flag *"dumping_location_1"* is set
    - Remove star flag *"dumping_location_1"*
  - **Pick a random system:**
    - **Where:**
      - Star flag *"dumping_location_2"* is set
    - Remove star flag *"dumping_location_2"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`

### Flags set

`wasted_dump_target`

## Option 4 of 4: Reconsider.

Button text key: `STH_malon_flavour.4.d`

### Effects

- Trigger event [STH_malon_flavour.2](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.2.md)
- ***Behind the scenes:***
  - **Pick a random system:**
    - **Where:**
      - Star flag *"dumping_location_1"* is set
    - Remove star flag *"dumping_location_1"*
  - **Pick a random system:**
    - **Where:**
      - Star flag *"dumping_location_2"* is set
    - Remove star flag *"dumping_location_2"*
  - **Pick a random system:**
    - **Where:**
      - Star flag *"dumping_location_3"* is set
    - Remove star flag *"dumping_location_3"*

### Triggers events

- [Waste Management](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.2.md) (`STH_malon_flavour.2`)

## Triggers (1)

Events this event fires:

- [Waste Management](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.2.md) (`STH_malon_flavour.2`) - from option 4

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_malon_flavour.1`](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.1.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_malon_flavour.1`](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.1.md)
- depth 1: [Waste Management](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.2.md) (`STH_malon_flavour.2`)
- depth 2: [Waste ready for collection](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.11.md) (`STH_malon_flavour.11`)
- depth 2: [Theta radiation subsides](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.3.md) (`STH_malon_flavour.3`)
- depth 2: [Theta Radiation ready to be dumped](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.4.md) (`STH_malon_flavour.4`) <- **this event**

## Flags set by this event

`dumping_location_1`, `dumping_location_2`, `dumping_location_3`, `wasted_dump_target`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
