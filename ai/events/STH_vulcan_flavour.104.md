# Kolinahr

- **Type:** Event
- **ID:** `STH_vulcan_flavour.104`
- **Listed in:** [Events > STH_vulcan_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_flavour&selectedEvent=STH_vulcan_flavour.104](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_flavour&selectedEvent=STH_vulcan_flavour.104)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vulcan_flavour` (faction: vulcan, category: misc, 5 events)
- **Title:** Kolinahr (text key `STH_vulcan_flavour.104.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_kolinahr` ([image](https://www.stnewhorizons.org/pictures/kolinahr.webp))
- **Source file:** `STH_vulcan_flavour_events.txt`

## Description

\[From.GetName\]'s attempt to complete the Kolinahr has been successful. Indeed, as \[From.GetSheHe\] was able to attain the fusion of intellect and spirit, embracing the Time of Truth and the state of pure logic it heralds, an epiphany caught in \[From.GetHerHis\] meditating mind. On returning to the monastery, the elders were sufficiently impressed with \[From.GetName\]'s new understanding of the nature of logic that they felt it appropriate to bestow the title of Kolinahr Master on \[From.GetHerHim\].

With the ritual completed, \[From.GetName\] formally requests permission to return to duty.

## Trigger Conditions

The event can only fire if:

- Is not an Assimilator
- Is Infester: **no**
- The source exists

## Options (1)

1. Intriguing.

## Option 1 of 1: Intriguing.

Button text key: `STH_vulcan_flavour.104.a`

### Effects

- ***Behind the scenes:***
  - **Clone a leader:**
    - **Target:** from
    - Class: Scientist
    - **Effect:**
      - Gain trait: **Kolinahr Master**
  - **The source:**
    - **Kill leader:**
      - Show Notification: **no**

## Triggered By (1)

Events that fire this event:

- [Kolinahr](https://www.stnewhorizons.org/ai/events/STH_vulcan_flavour.101.md) (`STH_vulcan_flavour.101`) - via option 1 "Fascinating."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Kolinahr](https://www.stnewhorizons.org/ai/events/STH_vulcan_flavour.101.md) (`STH_vulcan_flavour.101`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Kolinahr](https://www.stnewhorizons.org/ai/events/STH_vulcan_flavour.101.md) (`STH_vulcan_flavour.101`)
- depth 1: [Kolinahr](https://www.stnewhorizons.org/ai/events/STH_vulcan_flavour.102.md) (`STH_vulcan_flavour.102`)
- depth 1: [Kolinahr](https://www.stnewhorizons.org/ai/events/STH_vulcan_flavour.103.md) (`STH_vulcan_flavour.103`)
- depth 1: [Kolinahr](https://www.stnewhorizons.org/ai/events/STH_vulcan_flavour.104.md) (`STH_vulcan_flavour.104`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
