# \[fromfrom.GetName\] Captured

- **Type:** Event
- **ID:** `grand_archive.9005`
- **Listed in:** [Events > grand_archive](https://www.stnewhorizons.org/ai/events/groups/grand-archive.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=grand_archive&selectedEvent=grand_archive.9005](https://www.stnewhorizons.org/events.html?namespace=grand_archive&selectedEvent=grand_archive.9005)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `grand_archive` (faction: generic, category: misc, 13 events)
- **Title:** \[fromfrom.GetName\] Captured (text key `grand_archive.9005.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_leader_recruitment_bg_renowned` ([image](https://www.stnewhorizons.org/pictures/leader_recruitment_bg_renowned.webp))
- **Source file:** `grand_archive_events.txt`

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
  - Resource: Energy Credits
  - Value: at least 100

### Effects

- Tag: Hire Leader
- Small Fixed Energy Cost: **yes**
- ***Behind the scenes:***
  - **Clone a leader:**
    - **Target:** fromfrom
    - Skip Background Generation: **yes**
  - **The source's source:**
    - **Kill leader:**
      - Show Notification: **no**
  - **The source:**
    - Small Fixed Energy Reward: **yes**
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
  - Trigger event [grand_archive.9005](https://www.stnewhorizons.org/ai/events/grand_archive.9005.md) after 180 days

### Triggers events

- [\[fromfrom.GetName\] Captured](https://www.stnewhorizons.org/ai/events/grand_archive.9005.md) (`grand_archive.9005`)

### Flags set

`captured_leader_decision_postponed`

## Option 3 of 3: We will not pay.

Button text key: `grand_archive.9005.c`

### Effects

- Tag: Dismiss Leader
- ***Behind the scenes:***
  - **The source:**
    - Trigger event [grand_archive.9010](https://www.stnewhorizons.org/ai/events/grand_archive.9010.md) after 2 days

### Triggers events

- [Walk the Plank](https://www.stnewhorizons.org/ai/events/grand_archive.9010.md) (`grand_archive.9010`)

## Triggered By (1)

Events that fire this event:

- [\[fromfrom.GetName\] Captured](https://www.stnewhorizons.org/ai/events/grand_archive.9005.md) (`grand_archive.9005`) - via option 2 "We should think about it."

## Triggers (2)

Events this event fires:

- [\[fromfrom.GetName\] Captured](https://www.stnewhorizons.org/ai/events/grand_archive.9005.md) (`grand_archive.9005`) - from option 2
- [Walk the Plank](https://www.stnewhorizons.org/ai/events/grand_archive.9010.md) (`grand_archive.9010`) - from option 3

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [\[fromfrom.GetName\] Captured](https://www.stnewhorizons.org/ai/events/grand_archive.9005.md) (`grand_archive.9005`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [\[fromfrom.GetName\] Captured](https://www.stnewhorizons.org/ai/events/grand_archive.9005.md) (`grand_archive.9005`) <- **this event**
- depth 1: [Walk the Plank](https://www.stnewhorizons.org/ai/events/grand_archive.9010.md) (`grand_archive.9010`)

## Flags set by this event

`captured_leader_decision_postponed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
