# STH_components.2000

- **Type:** Event
- **ID:** `STH_components.2000`
- **Listed in:** [Events > STH_components](https://www.stnewhorizons.org/ai/events/groups/sth-components.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.2000](https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.2000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_components` (faction: generic, category: misc, 49 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_component_events.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Global flag *"ship_boarding_mechanic_disabled"* is set
- **FROM:**
  - Is a normal country
  - **None of these:**
    - Country flag *"the_borg_collective"* is set
    - Country flag *"undine_vanguard"* is set
- Uses Boarding Mechanic: **yes**
- **The source's source:**
  - **Not:** Fleet flag *"boarding_cooldown"* is set
  - **Not:** Fleet flag *"boarding_underway"* is set
  - **Not:** Fleet flag *"boarding_prize_fleet"* is set
  - **For any owned ship where:**
    - Has Boarding Component:
- **FromFromFrom:**
  - **Not:** Fleet flag *"boarding_underway"* is set
  - **The fleet:**
    - **Not:** Fleet flag *"boarding_prize_fleet"* is set
  - Ship class is **Military Ship**
  - **The owner:**
    - Is a normal country
  - **None of these:**
    - Ship size is **Doomsday Machine**
    - Ship size is **Tin-man**
    - Ship size is **Alien Probe**
    - Ship size is **Mysterious Ship**
    - Ship size is **Stealth Escort**
    - **The owner:**
      - Country flag *"xindi_probe_country"* is set
    - **The owner:**
      - Country flag *"whale_probe_country"* is set
    - **The owner:**
      - Country flag *"vger_probe_country"* is set
    - **The owner:**
      - Country flag *"gomtuu_country"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"combat_owner"*
- **Randomly choose one of:**
  - **70:**
    - **Modifier:**
      - `factor = 2`
      - **FromFromFrom:**
        - **For any owned ship where:**
          - Has Hp Percentage: fewer than 0.99
    - **Modifier:**
      - `factor = 10`
      - **FromFromFrom:**
        - **For any owned ship where:**
          - +0 Has Shield Hp
    - Trigger event [STH_components.2001](https://www.stnewhorizons.org/ai/events/STH_components.2001.md) after 5 days (random delay up to 10 days)
    - **FromFromFrom:**
      - Remember this as target *"boarded_fleet"*
    - **The source's source:**
      - **Set Timed Fleet Flag:**
        - Flag: Boarding Cooldown
        - `days = 5`
  - **30:**
    - **Modifier:**
      - `factor = 2`
      - **FromFromFrom:**
        - **For any owned ship where:**
          - Has Boarding Component: **yes**
  - **30:**
    - **Modifier:**
      - `factor = 2`
      - **FromFromFrom:**
        - **For any owned ship where:**
          - +0 Has Shield Hp
    - Trigger event [STH_components.2001](https://www.stnewhorizons.org/ai/events/STH_components.2001.md) after 10 days
    - **FromFromFrom:**
      - Remember this as target *"boarded_fleet"*
    - **The source's source:**
      - **Set Timed Fleet Flag:**
        - Flag: Boarding Cooldown
        - `days = 10`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_entering_battle`

## Triggers (1)

Events this event fires:

- [`STH_components.2001`](https://www.stnewhorizons.org/ai/events/STH_components.2001.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [`STH_components.2000`](https://www.stnewhorizons.org/ai/events/STH_components.2000.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_components.2000`](https://www.stnewhorizons.org/ai/events/STH_components.2000.md) <- **this event**
- depth 1: [`STH_components.2001`](https://www.stnewhorizons.org/ai/events/STH_components.2001.md)
- depth 2: [`STH_components.2002`](https://www.stnewhorizons.org/ai/events/STH_components.2002.md)
- depth 2: [Ship Boarding in Process](https://www.stnewhorizons.org/ai/events/STH_components.2003.md) (`STH_components.2003`)
- depth 3: [Intruders Onboard](https://www.stnewhorizons.org/ai/events/STH_components.2005.md) (`STH_components.2005`)
- depth 3: [Ship Sabotaged!](https://www.stnewhorizons.org/ai/events/STH_components.2006.md) (`STH_components.2006`)
- depth 3: [Ship Disabled!](https://www.stnewhorizons.org/ai/events/STH_components.2007.md) (`STH_components.2007`)
- depth 3: [Ship Defended!](https://www.stnewhorizons.org/ai/events/STH_components.2008.md) (`STH_components.2008`)
- depth 3: [Ship Boarding unsuccessful](https://www.stnewhorizons.org/ai/events/STH_components.2009.md) (`STH_components.2009`)
- depth 3: [Enemy Ship Successfully Boarded](https://www.stnewhorizons.org/ai/events/STH_components.2010.md) (`STH_components.2010`)
- depth 3: [Ship Successfully Sabotaged](https://www.stnewhorizons.org/ai/events/STH_components.2011.md) (`STH_components.2011`)
- depth 3: [Ship Successfully Disabled](https://www.stnewhorizons.org/ai/events/STH_components.2012.md) (`STH_components.2012`)
- depth 3: [We have captured a ship](https://www.stnewhorizons.org/ai/events/STH_components.2013.md) (`STH_components.2013`)
- depth 3: [Ship has been captured](https://www.stnewhorizons.org/ai/events/STH_components.2014.md) (`STH_components.2014`)
- depth 3: [Ship has been destroyed](https://www.stnewhorizons.org/ai/events/STH_components.2015.md) (`STH_components.2015`)
- depth 3: [Ship has been destroyed](https://www.stnewhorizons.org/ai/events/STH_components.2016.md) (`STH_components.2016`)
- depth 3: [Shields hold](https://www.stnewhorizons.org/ai/events/STH_components.2017.md) (`STH_components.2017`)
- depth 3: [Enemies Shields Hold](https://www.stnewhorizons.org/ai/events/STH_components.2018.md) (`STH_components.2018`)

## Flags set by this event

`boarding_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
