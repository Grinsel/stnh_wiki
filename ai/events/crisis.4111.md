# Crisis Repealed

- **Type:** Event
- **ID:** `crisis.4111`
- **Listed in:** [Events > crisis](https://www.stnewhorizons.org/ai/events/groups/crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=crisis&selectedEvent=crisis.4111](https://www.stnewhorizons.org/events.html?namespace=crisis&selectedEvent=crisis.4111)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `crisis` (faction: generic, category: crisis, 23 events)
- **Title:** Crisis Repealed (text key `crisis.4110.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_diplomatic_visit` ([image](https://www.stnewhorizons.org/pictures/diplomatic_visit.webp))
- **Source file:** `nemesis_crisis_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The Galactic Senate has repealed the resolution declaring us a "galactic crisis" and all Community members have been ordered to stand down. Military actions against us have ceased... for now.

**Condition** (this text is used if):

- Is not homicidal
- **Not:** Has ascension perk **The Weak will Perish**

## Description variant 2 of 2

The Galactic Senate has repealed the resolution declaring us a "galactic crisis" and all Community members have been ordered to stand down. Military actions against us have ceased... for now.

If we want to continue fighting, there is nothing stopping us from declaring war on the fools individually, taking them out one by one...

**Condition** (this text is used if):

- Is homicidal OR Has ascension perk **The Weak will Perish**

## Options (2)

1. So they came to their senses.
2. They fear us!

## Option 1 of 2: So they came to their senses.

Button text key: `crisis.4111.a`

### Shows if

The option is only shown if:

- Is not homicidal

## Option 2 of 2: They fear us!

Button text key: `crisis.4111.b`

### Shows if

The option is only shown if:

- Is homicidal

## Triggered By (1)

Events that fire this event:

- [`crisis.4098`](https://www.stnewhorizons.org/ai/events/crisis.4098.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`crisis.4098`](https://www.stnewhorizons.org/ai/events/crisis.4098.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`crisis.4098`](https://www.stnewhorizons.org/ai/events/crisis.4098.md)
- depth 1: [Crisis Repealed](https://www.stnewhorizons.org/ai/events/crisis.4110.md) (`crisis.4110`)
- depth 1: [Crisis Repealed](https://www.stnewhorizons.org/ai/events/crisis.4111.md) (`crisis.4111`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
