# \[fromfrom.GetName\] Assimilated

- **Type:** Event
- **ID:** `STH_components.2021`
- **Listed in:** [Events > STH_components](https://www.stnewhorizons.org/ai/events/groups/sth-components.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.2021](https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.2021)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_components` (faction: generic, category: misc, 49 events)
- **Title:** \[fromfrom.GetName\] Assimilated (text key `STH_components.2021.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_leader_recruitment_bg_borg` ([image](https://www.stnewhorizons.org/pictures/leader_recruitment_bg_borg.webp))
- **Source file:** `STH_component_events.txt`

## Description

Our \[fromfrom.GetClass\] \[fromfrom.GetName\] has been captured and assimilated by \[from.GetName\] during the battle in \[fromfromfrom.GetName\]. We have a limited chance to attempt a rescue, but should we fail we could lose more to the Borg.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Gain trait: **Partially Assimilated**

## Options (2)

1. Attempt to rescue \[fromfrom.GetName\].
2. Accept \[fromfrom.GetName\]'s fate.

## Option 1 of 2: Attempt to rescue \[fromfrom.GetName\].

Button text key: `STH_components.2021.a`

**Tooltip:** *Attempt to rescue the leader from the Borg, as long as you de-assimilation tech and policies.* (key `STH_components.2021.a.tt`)

### Requires

The option can only be picked if:

- Has researched **Drone Reprogramming Regime**
- Country flag *"de_assimilation_policy_enabled"* is set
- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 100

### Effects

- Tag: Hire Leader
- Small Fixed Energy Cost: **yes**
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **70:**
      - **The source:**
        - Trigger event [STH_components.2022](https://www.stnewhorizons.org/ai/events/STH_components.2022.md) after 2 days
    - **30:**
      - **Modifier:**
        - `factor = 4`
        - **The source's source:**
          - Is Hero: OR Is Named Leader:
      - **Clone a leader:**
        - **Target:** fromfrom
        - Skip Background Generation: **yes**
        - **Effect:**
          - **Set Timed Leader Flag:**
            - Flag: Borg Freed Leader
            - `days = 3`
      - **The source's source:**
        - **Kill leader:**
          - Show Notification: **no**
      - Trigger event [STH_components.2023](https://www.stnewhorizons.org/ai/events/STH_components.2023.md) after 1 days

### Triggers events

- [\[fromfrom.GetName\] Assimilated](https://www.stnewhorizons.org/ai/events/STH_components.2022.md) (`STH_components.2022`)
- [Attempt Failed](https://www.stnewhorizons.org/ai/events/STH_components.2023.md) (`STH_components.2023`)

### Flags set

`borg_freed_leader`

## Option 2 of 2: Accept \[fromfrom.GetName\]'s fate.

Button text key: `STH_components.2021.b`

### Effects

- Tag: Dismiss Leader
- ***Behind the scenes:***
  - **The source:**
    - Trigger event [STH_components.2022](https://www.stnewhorizons.org/ai/events/STH_components.2022.md) after 2 days

### Triggers events

- [\[fromfrom.GetName\] Assimilated](https://www.stnewhorizons.org/ai/events/STH_components.2022.md) (`STH_components.2022`)

## Triggers (2)

Events this event fires:

- [\[fromfrom.GetName\] Assimilated](https://www.stnewhorizons.org/ai/events/STH_components.2022.md) (`STH_components.2022`) - from option 1, option 2
- [Attempt Failed](https://www.stnewhorizons.org/ai/events/STH_components.2023.md) (`STH_components.2023`) - from option 1

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [\[fromfrom.GetName\] Assimilated](https://www.stnewhorizons.org/ai/events/STH_components.2021.md) (`STH_components.2021`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [\[fromfrom.GetName\] Assimilated](https://www.stnewhorizons.org/ai/events/STH_components.2021.md) (`STH_components.2021`) <- **this event**
- depth 1: [\[fromfrom.GetName\] Assimilated](https://www.stnewhorizons.org/ai/events/STH_components.2022.md) (`STH_components.2022`)
- depth 1: [Attempt Failed](https://www.stnewhorizons.org/ai/events/STH_components.2023.md) (`STH_components.2023`)

## Flags set by this event

`borg_freed_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
