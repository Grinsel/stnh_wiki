# El-Aurians Rescued

- **Type:** Event
- **ID:** `STH_galactic_features.3008`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3008](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3008)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** El-Aurians Rescued (text key `STH_galactic_features.3008.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_nexus` ([image](https://www.stnewhorizons.org/pictures/nexus_1.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

Thanks to the efforts of those onboard \[nexus_ship.GetName\] the passengers and crew of the El-Aurian ships were rescued from their transports. The El-Aurians dazed and confused officially asked for a new home within our borders or a sample of their collective wisdom if they were not welcome on any of our planets.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"el_aurians_saved"*

## Options (3)

1. Offer them a home on our homeworld.
2. Off them a home on one of our worlds.
3. Take the research.

## Option 1 of 3: Offer them a home on our homeworld.

Button text key: `STH_galactic_features.3008.a`

### Requires

The option can only be picked if:

- **The capital planet:**
  - Free housing: more than 0

### Effects

- ***Behind the scenes:***
  - **The capital planet:**
    - **Create Pop Group:**
      - Species: Event Target:ElaurianSpecies

## Option 2 of 3: Off them a home on one of our worlds.

Button text key: `STH_galactic_features.3008.b`

### Requires

The option can only be picked if:

- **For any owned planet where:**
  - Free housing: more than 0
  - **Not:** Is the same as The root scope -> The capital planet

### Effects

- ***Behind the scenes:***
  - **Pick a random owned planet:**
    - **Where:**
      - Free housing: more than 0
      - **Not:** Is the same as The root scope -> The capital planet
    - **Create Pop Group:**
      - Species: Event Target:ElaurianSpecies

## Option 3 of 3: Take the research.

Button text key: `STH_galactic_features.3008.c`

### Effects

- **Add Stored Research:**
  - Type: Society
  - `amount = 400`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **20:**
      - Trigger event [STH_galactic_features.3009](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3009.md) after 1 days
    - **70:**
      - **Modifier:**
        - `factor = 100`
        - Global flag *"galactic_war_YES"* is set
      - **Modifier:**
        - `factor = 10000`
        - Global flag *"STH_canon_mode_on"* is set
      - Trigger event [STH_galactic_features.3010](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3010.md) after 1 days
    - **10:**
      - Trigger event [STH_galactic_features.3011](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3011.md) after 1 days

## Triggered By (2)

Events that fire this event:

- [Entering the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3006.md) (`STH_galactic_features.3006`) - via option 2 "Use the Transporter."
- [Into the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3012.md) (`STH_galactic_features.3012`) - via option 1 "Attempt the transporter.", option 2 "Use the Tractor Beam.", option 3 "Use the deflector to disperse the Nexus effects."

## Triggers (3)

Events this event fires:

- [Leaving the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3009.md) (`STH_galactic_features.3009`) - from the event's own effects (not a specific option)
- [\[lost_leader.GetName\] lost to the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3010.md) (`STH_galactic_features.3010`) - from the event's own effects (not a specific option)
- [Ship damaged within the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3011.md) (`STH_galactic_features.3011`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 12 events linked by triggering. Chain start: [Energy ribbon in space](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3015.md) (`STH_galactic_features.3015`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Energy ribbon in space](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3015.md) (`STH_galactic_features.3015`)
- depth 1: [Transports destroyed](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3002.md) (`STH_galactic_features.3002`)
- depth 1: [Ship destroyed by the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3004.md) (`STH_galactic_features.3004`)
- depth 1: [Research gained](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3005.md) (`STH_galactic_features.3005`)
- depth 1: [Entering the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3006.md) (`STH_galactic_features.3006`)
- depth 2: [Ship destroyed by the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3007.md) (`STH_galactic_features.3007`)
- depth 2: [El-Aurians Rescued](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3008.md) (`STH_galactic_features.3008`) <- **this event**
- depth 2: [Into the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3012.md) (`STH_galactic_features.3012`)
- depth 2: [Rescue attempt failed](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3013.md) (`STH_galactic_features.3013`)
- depth 3: [Leaving the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3009.md) (`STH_galactic_features.3009`)
- depth 3: [\[lost_leader.GetName\] lost to the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3010.md) (`STH_galactic_features.3010`)
- depth 3: [Ship damaged within the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3011.md) (`STH_galactic_features.3011`)

## Flags set by this event

`el_aurians_saved`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
