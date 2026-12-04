# Gomtuu reaches out once more

- **Type:** Event
- **ID:** `STH_gomtuu.18`
- **Listed in:** [Events > STH_gomtuu](https://www.stnewhorizons.org/ai/events/groups/sth-gomtuu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.18](https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.18)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_gomtuu` (faction: generic, category: misc, 34 events)
- **Title:** Gomtuu reaches out once more (text key `STH_gomtuu.18.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `event_target:GomtuuPlanet`
- **Picture:** `medical_room` ([image](https://www.stnewhorizons.org/pictures/medical_room.webp))
- **Source file:** `STH_gomtuu_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Thank you for aiding me, I sense a bond between your \[gomtuu_leader.GetRulerTitle\] and myself that I have not felt since I lost my former crew.

This fills me with a new found desire for life, I offer you this once in a lifetime chance to join me on this adventure, but understand if this is not for you.

## Description variant 2 of 2

The anger for this injustice has rekindled my desire for life, I offer you this chance to join me on my quest \[gomtuu_leader.GetName\] - there is much we could do together, you are better than your cowardly masters.

## Options (4)

1. What will you do next?
2. What will happen to our officer?
3. \[gomtuu_leader.GetName\] can join you.
4. We insist they stay with us.

## Option 1 of 4: What will you do next?

Button text key: `STH_gomtuu.18.a`

### Effects

- **Response text:** These pirates have shown me that there is much still to live for and much more still to see, I ask you to join me.
- *Dialog only - no gameplay effects*

## Option 2 of 4: What will happen to our officer?

Button text key: `STH_gomtuu.18.b`

### Effects

- **Response text:** They will see far more than you could ever imagine and see worlds they can only dream of.
- *Dialog only - no gameplay effects*

## Option 3 of 4: \[gomtuu_leader.GetName\] can join you.

Button text key: `STH_gomtuu.18.c`

### Shows if

The option is only shown if:

- Country flag *"sth_gomtuu_defend"* is set

### Effects

- Trigger event [STH_gomtuu.21](https://www.stnewhorizons.org/ai/events/STH_gomtuu.21.md) after 3 days

### Triggers events

- [\[gomtuu_leader.GetName\] & Gomtuu depart together](https://www.stnewhorizons.org/ai/events/STH_gomtuu.21.md) (`STH_gomtuu.21`)

## Option 4 of 4: We insist they stay with us.

Button text key: `STH_gomtuu.18.d`

**Tooltip:** *You have enough resources to keep your leader.* (key `STH_gomtuu.18.a.tooltip`)

### Shows if

The option is only shown if:

- **Any one of:**
  - Has Influence: Amount: at least 500
  - Country flag *"sth_gomtuu_betrayed"* is set
  - Country flag *"sth_gomtuu_defend"* is set

### Effects

- **Randomly choose one of:**
  - **50:**
    - Trigger event [STH_gomtuu.22](https://www.stnewhorizons.org/ai/events/STH_gomtuu.22.md) after 2 days
  - **50:**
    - Trigger event [STH_gomtuu.23](https://www.stnewhorizons.org/ai/events/STH_gomtuu.23.md) after 2 days

### Triggers events

- [Gomtuu departs alone](https://www.stnewhorizons.org/ai/events/STH_gomtuu.22.md) (`STH_gomtuu.22`)
- [Gomtuu departs alone](https://www.stnewhorizons.org/ai/events/STH_gomtuu.23.md) (`STH_gomtuu.23`)

## Triggered By (1)

Events that fire this event:

- [Pirates defeated](https://www.stnewhorizons.org/ai/events/STH_gomtuu.17.md) (`STH_gomtuu.17`) - via option 1 "The pirates have been destroyed.", option 2 "What will happen next?"

## Triggers (3)

Events this event fires:

- [\[gomtuu_leader.GetName\] & Gomtuu depart together](https://www.stnewhorizons.org/ai/events/STH_gomtuu.21.md) (`STH_gomtuu.21`) - from option 3
- [Gomtuu departs alone](https://www.stnewhorizons.org/ai/events/STH_gomtuu.22.md) (`STH_gomtuu.22`) - from option 4
- [Gomtuu departs alone](https://www.stnewhorizons.org/ai/events/STH_gomtuu.23.md) (`STH_gomtuu.23`) - from option 4

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [`STH_gomtuu.7`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.7.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_gomtuu.7`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.7.md)
- depth 1: [Tin Man found safe](https://www.stnewhorizons.org/ai/events/STH_gomtuu.8.md) (`STH_gomtuu.8`)
- depth 2: [Gomtuu seeks revenge](https://www.stnewhorizons.org/ai/events/STH_gomtuu.19.md) (`STH_gomtuu.19`)
- depth 3: [Pirates defeated](https://www.stnewhorizons.org/ai/events/STH_gomtuu.17.md) (`STH_gomtuu.17`)
- depth 4: [Gomtuu reaches out once more](https://www.stnewhorizons.org/ai/events/STH_gomtuu.18.md) (`STH_gomtuu.18`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
