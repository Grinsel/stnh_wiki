# Kolinahr

- **Type:** Event
- **ID:** `STH_vulcan_flavour.102`
- **Listed in:** [Events > STH_vulcan_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_flavour&selectedEvent=STH_vulcan_flavour.102](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_flavour&selectedEvent=STH_vulcan_flavour.102)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vulcan_flavour` (faction: vulcan, category: misc, 5 events)
- **Title:** Kolinahr (text key `STH_vulcan_flavour.102.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_kolinahr` ([image](https://www.stnewhorizons.org/pictures/kolinahr.webp))
- **Source file:** `STH_vulcan_flavour_events.txt`

## Description

\[From.GetName\]'s attempt to complete the Kolinahr has been unsuccessful. While \[From.GetSheHe\] was able to come close to attaining the fusion of intellect and spirit, the Time of Truth and the state of pure logic it heralds eluded \[From.GetHerHim\].

While not dismissing a future attempt to complete the ritual, \[From.GetName\] believes it is not appropriate to return to duty.

## Trigger Conditions

The event can only fire if:

- Is not an Assimilator
- Is Infester: **no**
- The source exists

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `STH_vulcan_flavour.102.a`

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - **The source:**
      - Is Stnh Commander: **yes**
  - **Then do:**
    - **Clone a leader:**
      - **Target:** from
      - Class: Commander
      - **Effect:**
        - Set leader flag *"kohlinahrFailed"*
  - **Otherwise, if:**
    - **The source:**
      - Is Military Leader: **yes**
  - **Then do:**
    - **Clone a leader:**
      - **Target:** from
      - Class: Commander
      - **Effect:**
        - Set leader flag *"kohlinahrFailed"*
  - **Otherwise, if:**
    - **The source:**
      - Leader Class: Official
  - **Then do:**
    - **Clone a leader:**
      - **Target:** from
      - Class: Official
      - **Effect:**
        - Set leader flag *"kohlinahrFailed"*
  - **Otherwise, if:**
    - **The source:**
      - Leader Class: Scientist
  - **Then do:**
    - **Clone a leader:**
      - **Target:** from
      - Class: Scientist
      - **Effect:**
        - Set leader flag *"kohlinahrFailed"*
  - **The source:**
    - **Kill leader:**
      - Show Notification: **no**

### Flags set

`kohlinahrFailed`

## Triggered By (1)

Events that fire this event:

- [Kolinahr](https://www.stnewhorizons.org/ai/events/STH_vulcan_flavour.101.md) (`STH_vulcan_flavour.101`) - via option 1 "Fascinating."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Kolinahr](https://www.stnewhorizons.org/ai/events/STH_vulcan_flavour.101.md) (`STH_vulcan_flavour.101`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Kolinahr](https://www.stnewhorizons.org/ai/events/STH_vulcan_flavour.101.md) (`STH_vulcan_flavour.101`)
- depth 1: [Kolinahr](https://www.stnewhorizons.org/ai/events/STH_vulcan_flavour.102.md) (`STH_vulcan_flavour.102`) <- **this event**
- depth 1: [Kolinahr](https://www.stnewhorizons.org/ai/events/STH_vulcan_flavour.103.md) (`STH_vulcan_flavour.103`)
- depth 1: [Kolinahr](https://www.stnewhorizons.org/ai/events/STH_vulcan_flavour.104.md) (`STH_vulcan_flavour.104`)

## Flags set by this event

`kohlinahrFailed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
