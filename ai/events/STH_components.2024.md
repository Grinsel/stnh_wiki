# \[fromfrom.GetName\] Captured

- **Type:** Event
- **ID:** `STH_components.2024`
- **Listed in:** [Events > STH_components](https://www.stnewhorizons.org/ai/events/groups/sth-components.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.2024](https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.2024)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_components` (faction: generic, category: misc, 49 events)
- **Title:** \[fromfrom.GetName\] Captured (text key `grand_archive.9005.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_leader_recruitment_bg_renowned` ([image](https://www.stnewhorizons.org/pictures/leader_recruitment_bg_renowned.webp))
- **Source file:** `STH_component_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Our \[fromfrom.GetClass\] \[fromfrom.GetName\] has been captured by \[from.GetName\] during the battle in \[fromfromfrom.GetName\]. They have demanded ransom in exchange for \[fromfrom.GetHisHer\] life.

**Condition** (this text is used if):

- **None of the following:**
  - Country flag *"captured_leader_decision_postponed"* is set
  - *@fromfrom = true*

## Description variant 2 of 2

As previously reported, our Commander \[fromfrom.GetName\] has been captured by \[from.GetName\] who are willing to accept payment in exchange for \[fromfrom.GetHisHer\] life.

**Condition** (this text is used if):

- Country flag *"captured_leader_decision_postponed"* is set
- *@fromfrom = true*

## Options (3)

1. Pay the ransom.
2. We should think about it.
3. We will not pay.

## Option 1 of 3: Pay the ransom.

Button text key: `grand_archive.9005.a`

**Tooltip:** *\[fromfrom.GetName\] will be released and return to our ranks.* (key `grand_archive.9005.a.tt`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Latinum
  - Value: at least 100

### Effects

- Tag: Hire Leader
- Medium Fixed Latinum Cost: **yes**
- ***Behind the scenes:***
  - **Clone a leader:**
    - **Target:** fromfrom
    - Skip Background Generation: **yes**
  - **The source's source:**
    - **Kill leader:**
      - Show Notification: **no**
  - **The source:**
    - Medium Fixed Latinum Reward: **yes**
    - **Create Message:**
      - Type: MESSAGE LEADER RANSOM PAID
      - Localization: We have received a ransom payment from \[this.GetName\] for the safe return of their Commander \[fromfrom.GetName\].
      - `days = 20`
      - **Variable:**
        - Type: Name
        - Localization: COUNTRY
        - Scope: Root
      - **Variable:**
        - Type: Name
        - Localization: Leader
        - Scope: Root.Fromfrom

## Option 2 of 3: We should think about it.

Button text key: `grand_archive.9005.b`

### Shows if

The option is only shown if:

- **None of the following:**
  - Country flag *"captured_leader_decision_postponed"* is set
  - *@fromfrom = true*

### Effects

- Set country flag *"captured_leader_decision_postponed"*
- *@fromfrom = true*
- ***Behind the scenes:***
  - Trigger event [STH_components.2024](https://www.stnewhorizons.org/ai/events/STH_components.2024.md) after 180 days

### Triggers events

- [\[fromfrom.GetName\] Captured](https://www.stnewhorizons.org/ai/events/STH_components.2024.md) (`STH_components.2024`)

### Flags set

`captured_leader_decision_postponed`

## Option 3 of 3: We will not pay.

Button text key: `grand_archive.9005.c`

### Effects

- Tag: Dismiss Leader
- ***Behind the scenes:***
  - **The source:**
    - Trigger event [STH_components.2026](https://www.stnewhorizons.org/ai/events/STH_components.2026.md) after 2 days

### Triggers events

- [Walk the Plank](https://www.stnewhorizons.org/ai/events/STH_components.2026.md) (`STH_components.2026`)

## Triggered By (1)

Events that fire this event:

- [\[fromfrom.GetName\] Captured](https://www.stnewhorizons.org/ai/events/STH_components.2024.md) (`STH_components.2024`) - via option 2 "We should think about it."

## Triggers (2)

Events this event fires:

- [\[fromfrom.GetName\] Captured](https://www.stnewhorizons.org/ai/events/STH_components.2024.md) (`STH_components.2024`) - from option 2
- [Walk the Plank](https://www.stnewhorizons.org/ai/events/STH_components.2026.md) (`STH_components.2026`) - from option 3

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [\[fromfrom.GetName\] Captured](https://www.stnewhorizons.org/ai/events/STH_components.2029.md) (`STH_components.2029`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [\[fromfrom.GetName\] Captured](https://www.stnewhorizons.org/ai/events/STH_components.2029.md) (`STH_components.2029`)
- depth 1: [Walk the Plank](https://www.stnewhorizons.org/ai/events/STH_components.2026.md) (`STH_components.2026`)
- depth 1: [\[fromfrom.GetName\] Captured](https://www.stnewhorizons.org/ai/events/STH_components.2027.md) (`STH_components.2027`)
- depth 2: [\[fromfrom.GetName\] Captured](https://www.stnewhorizons.org/ai/events/STH_components.2024.md) (`STH_components.2024`) <- **this event**

## Flags set by this event

`captured_leader_decision_postponed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
