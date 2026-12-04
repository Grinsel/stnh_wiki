# A message of Peace from Solum

- **Type:** Event
- **ID:** `STH_prodigy.125`
- **Listed in:** [Events > STH_prodigy](https://www.stnewhorizons.org/ai/events/groups/sth-prodigy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.125](https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.125)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_prodigy` (faction: generic, category: story, 89 events)
- **Title:** A message of Peace from Solum (text key `STH_prodigy.125.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_prodigy_wormhole` ([image](https://www.stnewhorizons.org/pictures/prodigy_wormhole.webp))
- **Source file:** `STH_prodigy_story_events.txt`

## Description

As the preverbal dust settles in the aftermath of the Diviners attack on our fleets, a message comes in from Solum, it appears our Captain's message of peace has, for now, reached calmer ears. The Order appears to be content to leave us in peace for the moment.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Trigger event [STH_prodigy.126](https://www.stnewhorizons.org/ai/events/STH_prodigy.126.md) after 4 days
- Set country flag *"fallen_empire_target"* (600 days)
- **If the following is true:**
  - **For any country where:**
    - Country flag *"vau_nakat_order"* is set
    - Is a Fallen Empire
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"vau_nakat_order"* is set
    - Stnh Make Awakened Giant: **yes**
    - Gain Minerals +20000, Energy Credits +5000, Influence +1000
    - Apply opinion modifier *"opinion_refused_fallen_empire_demand"* towards Target "prodigy target country"
    - Trigger event [fallen_empires.13](https://www.stnewhorizons.org/ai/events/fallen_empires.13.md)
    - **If the following is true:**
      - **For any country where:**
        - Is a normal country
        - Relative power: \[{"who":"root"},{"category":"fleet"},{"value":{"\>=":"superior"}}\]
    - **Then do:**
      - Trigger event [fallen_empires.13](https://www.stnewhorizons.org/ai/events/fallen_empires.13.md)
    - **Add Casus Belli:**
      - Type: Cb Fe Punishment
      - Who: Event Target:Prodigy Target Country
      - `days = 600`
    - **For every country:**
      - **Where:**
        - Is a normal country OR Country type is **Unaffected Race** OR Country flag *"stnh_sleeping_giant"* is set
        - **Not:** Has communications with The root scope
      - Establish Communications No Message: Root
      - **The root scope:**
        - Remember this as target *"contact_empire"*
      - Trigger event [action.1](https://www.stnewhorizons.org/ai/events/action.1.md)

### Triggers events

- [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- [OK](https://www.stnewhorizons.org/ai/events/fallen_empires.13.md) (`fallen_empires.13`)
- [`STH_prodigy.126`](https://www.stnewhorizons.org/ai/events/STH_prodigy.126.md)

### Flags set

`fallen_empire_target`

## Triggered By (1)

Events that fire this event:

- [`STH_prodigy.120`](https://www.stnewhorizons.org/ai/events/STH_prodigy.120.md) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`) - from option 1
- [OK](https://www.stnewhorizons.org/ai/events/fallen_empires.13.md) (`fallen_empires.13`) - from option 1
- [`STH_prodigy.126`](https://www.stnewhorizons.org/ai/events/STH_prodigy.126.md) - from option 1

## Event Chain

Part of a chain of 58 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`)
- depth 1: [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- depth 2: [A message of Peace from Solum](https://www.stnewhorizons.org/ai/events/STH_prodigy.125.md) (`STH_prodigy.125`) <- **this event**

## Flags set by this event

`fallen_empire_target`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
