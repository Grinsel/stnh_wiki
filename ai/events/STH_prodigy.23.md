# Rok-Tahk and Jankom Pog

- **Type:** Event
- **ID:** `STH_prodigy.23`
- **Listed in:** [Events > STH_prodigy](https://www.stnewhorizons.org/ai/events/groups/sth-prodigy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.23](https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.23)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_prodigy` (faction: generic, category: story, 89 events)
- **Title:** Rok-Tahk and Jankom Pog (text key `STH_prodigy.23.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_prodigy_crashed` ([image](https://www.stnewhorizons.org/pictures/prodigy_crashed.webp))
- **Source file:** `STH_prodigy_story_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Having agreed to meet Zero on the ship, Dal progresses to be confronted by a towering Brikar and a diminutive Tellarite. 'Jankom Pog here's that you are getting out of here, Jankom Pog can help you!' grunts the Tellarite, the towering Brikar makes a low grumbling nose, which sounds like two boulders colliding.

Dal laughs, it is clear this escape has taken on a story of its own!

## Description variant 2 of 3

Dal progresses to be confronted by a towering Brikar and a diminutive Tellarite. 'Jankom Pog here's that you are getting out of here, Jankom Pog can help you!' grunts the Tellarite, the towering Brikar makes a low grumbling nose, which sounds like two boulders colliding.

Dal laughs, how many more tag-alongs will this escape involve?

## Description variant 3 of 3

Dal progresses to be confronted by a towering Brikar and a diminutive Tellarite. 'Jankom Pog here's that you are getting out of here, Jankom Pog can help you!' grunts the Tellarite, the towering Brikar makes a low grumbling nose, which sounds like two boulders colliding.

Dal laughs, it is clear this escape has taken on a story of its own!

## Options (2)

1. The more the merrier!
2. No chance.

## Option 1 of 2: The more the merrier!

Button text key: `STH_prodigy.23.a`

### Effects

- Trigger event [STH_prodigy.23](https://www.stnewhorizons.org/ai/events/STH_prodigy.23.md) after 3 days
- Set country flag *"prodigy_lostfound_rok_jankom"*
- Set country flag *"prodigy_lostfound_jankom"*
- Set country flag *"prodigy_lostfound_rok"*
- ***Behind the scenes:***
  - **If the following is true:**
    - Country flag *"prodigy_lostfound_gwyn"* is set
  - **Then do:**
    - **If the following is true:**
      - Country flag *"prodigy_lostfound_zero"* is set
      - Country flag *"prodigy_lostfound_rok_jankom"* is set
    - **Then do:**
      - Set country flag *"prodigy_lostfound_full_crew"*
      - Trigger event [STH_prodigy.24](https://www.stnewhorizons.org/ai/events/STH_prodigy.24.md) after 3 days
    - **If the following is true:**
      - Country flag *"prodigy_lostfound_no_zero"* is set
    - **Then do:**
      - **Randomly choose one of:**
        - **50:**
          - Trigger event [STH_prodigy.26](https://www.stnewhorizons.org/ai/events/STH_prodigy.26.md) after 3 days
        - **50:**
          - Trigger event [STH_prodigy.25](https://www.stnewhorizons.org/ai/events/STH_prodigy.25.md) after 3 days
    - **Otherwise:**
      - Trigger event [STH_prodigy.25](https://www.stnewhorizons.org/ai/events/STH_prodigy.25.md) after 3 days

### Triggers events

- [Rok-Tahk and Jankom Pog](https://www.stnewhorizons.org/ai/events/STH_prodigy.23.md) (`STH_prodigy.23`)
- [Lost and Found Part 2](https://www.stnewhorizons.org/ai/events/STH_prodigy.24.md) (`STH_prodigy.24`)
- [Lost and Found Part 2](https://www.stnewhorizons.org/ai/events/STH_prodigy.25.md) (`STH_prodigy.25`)
- [Lost and Found Part 2](https://www.stnewhorizons.org/ai/events/STH_prodigy.26.md) (`STH_prodigy.26`)

### Flags set

`prodigy_lostfound_full_crew`, `prodigy_lostfound_jankom`, `prodigy_lostfound_rok`, `prodigy_lostfound_rok_jankom`

## Option 2 of 2: No chance.

Button text key: `STH_prodigy.23.b`

### Effects

- Trigger event [STH_prodigy.23](https://www.stnewhorizons.org/ai/events/STH_prodigy.23.md) after 3 days
- Set country flag *"prodigy_lostfound_no_rok_jankom"*
- Set country flag *"prodigy_lostfound_no_jankom"*
- Set country flag *"prodigy_lostfound_no_rok"*
- ***Behind the scenes:***
  - **If the following is true:**
    - Country flag *"prodigy_lostfound_gwyn"* is set
  - **Then do:**
    - **If the following is true:**
      - Country flag *"prodigy_lostfound_zero"* is set OR Country flag *"prodigy_lostfound_rok_jankom"* is set
    - **Then do:**
      - Trigger event [STH_prodigy.25](https://www.stnewhorizons.org/ai/events/STH_prodigy.25.md) after 3 days
    - **If the following is true:**
      - Country flag *"prodigy_lostfound_no_zero"* is set
    - **Then do:**
      - Trigger event [STH_prodigy.25](https://www.stnewhorizons.org/ai/events/STH_prodigy.25.md) after 3 days
    - **Otherwise:**
      - Trigger event [STH_prodigy.25](https://www.stnewhorizons.org/ai/events/STH_prodigy.25.md) after 3 days

### Triggers events

- [Rok-Tahk and Jankom Pog](https://www.stnewhorizons.org/ai/events/STH_prodigy.23.md) (`STH_prodigy.23`)
- [Lost and Found Part 2](https://www.stnewhorizons.org/ai/events/STH_prodigy.25.md) (`STH_prodigy.25`)

### Flags set

`prodigy_lostfound_no_jankom`, `prodigy_lostfound_no_rok`, `prodigy_lostfound_no_rok_jankom`

## Triggered By (2)

Events that fire this event:

- [Fugitive Zero](https://www.stnewhorizons.org/ai/events/STH_prodigy.22.md) (`STH_prodigy.22`) - via option 1 "Agree to meet Zero on the ship.", option 2 "Refused to help Zero."
- [Rok-Tahk and Jankom Pog](https://www.stnewhorizons.org/ai/events/STH_prodigy.23.md) (`STH_prodigy.23`) - via option 1 "The more the merrier!", option 2 "No chance."

## Triggers (4)

Events this event fires:

- [Rok-Tahk and Jankom Pog](https://www.stnewhorizons.org/ai/events/STH_prodigy.23.md) (`STH_prodigy.23`) - from option 1, option 2
- [Lost and Found Part 2](https://www.stnewhorizons.org/ai/events/STH_prodigy.24.md) (`STH_prodigy.24`) - from option 1
- [Lost and Found Part 2](https://www.stnewhorizons.org/ai/events/STH_prodigy.25.md) (`STH_prodigy.25`) - from option 1, option 2
- [Lost and Found Part 2](https://www.stnewhorizons.org/ai/events/STH_prodigy.26.md) (`STH_prodigy.26`) - from option 1

## Event Chain

Part of a chain of 58 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`)
- depth 1: [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- depth 2: [The Protostar arrives](https://www.stnewhorizons.org/ai/events/STH_prodigy.10.md) (`STH_prodigy.10`)
- depth 3: [Protostar sent back to \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_prodigy.9.md) (`STH_prodigy.9`)
- depth 4: [Message from the Vau N'Akat](https://www.stnewhorizons.org/ai/events/STH_prodigy.6.md) (`STH_prodigy.6`)
- depth 5: [Protostar Escapes to far off Asteroid](https://www.stnewhorizons.org/ai/events/STH_prodigy.7.md) (`STH_prodigy.7`)
- depth 6: [Lost and Found](https://www.stnewhorizons.org/ai/events/STH_prodigy.20.md) (`STH_prodigy.20`)
- depth 7: [Lost and Found](https://www.stnewhorizons.org/ai/events/STH_prodigy.21.md) (`STH_prodigy.21`)
- depth 8: [Fugitive Zero](https://www.stnewhorizons.org/ai/events/STH_prodigy.22.md) (`STH_prodigy.22`)
- depth 9: [Rok-Tahk and Jankom Pog](https://www.stnewhorizons.org/ai/events/STH_prodigy.23.md) (`STH_prodigy.23`) <- **this event**

## Flags set by this event

`prodigy_lostfound_full_crew`, `prodigy_lostfound_jankom`, `prodigy_lostfound_no_jankom`, `prodigy_lostfound_no_rok`, `prodigy_lostfound_no_rok_jankom`, `prodigy_lostfound_rok`, `prodigy_lostfound_rok_jankom`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
