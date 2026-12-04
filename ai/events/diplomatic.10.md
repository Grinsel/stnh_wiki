# Researchers Suspect Foreign Ships

- **Type:** Event
- **ID:** `diplomatic.10`
- **Listed in:** [Events > diplomatic](https://www.stnewhorizons.org/ai/events/groups/diplomatic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.10](https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `diplomatic` (faction: generic, category: diplomacy, 34 events)
- **Title:** Researchers Suspect Foreign Ships (text key `diplomatic.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:encroaching_research_fleet`
- **Picture:** `GFX_evt_big_landing_ship` ([image](https://www.stnewhorizons.org/pictures/big_landing_ship.webp))
- **Source file:** `diplomatic_events.txt`

## Description

\[Root.GetName\] is known for its academic standards and drive to innovate, but staying at the bleeding edge does not only require discretion in how to perform research, but who to share it with. Our trade secrets are highly valued, domestically as well as throughout the galaxy, and some scientists are very guarded against attempts to illicitly access their data.

The presence of \[From.From.Owner.GetAdj\] science ships in our territory have caused many research facilities to suspect them of espionage. Some researchers have claimed that they cannot continue to operate under this perceived threat, requesting we close our borders to these suspicious \[From.From.Owner.GetSpeciesNamePlural\].

## Options (2)

1. Our scientists must feel safe from observation. Close the borders.
2. Science vessels are fellow researchers, not spies.

## Option 1 of 2: Our scientists must feel safe from observation. Close the borders.

Button text key: `diplomatic.10.a`

### Effects

- **Set Closed Borders:**
  - Who: FROMFROM
  - Status: **yes**
- Apply opinion modifier *"encroaching_scientists"* towards FROMFROM
- **FROMFROM:**
  - Trigger event [diplomatic.11](https://www.stnewhorizons.org/ai/events/diplomatic.11.md) after 7 days

### Triggers events

- [\[From.GetName\] Closes Borders](https://www.stnewhorizons.org/ai/events/diplomatic.11.md) (`diplomatic.11`)

## Option 2 of 2: Science vessels are fellow researchers, not spies.

Button text key: `diplomatic.10.b`

### Effects

- Small Fixed Influence Cost: **yes**

## Triggered By (1)

Events that fire this event:

- [`diplomatic.9`](https://www.stnewhorizons.org/ai/events/diplomatic.9.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [\[From.GetName\] Closes Borders](https://www.stnewhorizons.org/ai/events/diplomatic.11.md) (`diplomatic.11`) - from option 1

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [`diplomatic.9`](https://www.stnewhorizons.org/ai/events/diplomatic.9.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`diplomatic.9`](https://www.stnewhorizons.org/ai/events/diplomatic.9.md)
- depth 1: [Researchers Suspect Foreign Ships](https://www.stnewhorizons.org/ai/events/diplomatic.10.md) (`diplomatic.10`) <- **this event**
- depth 1: [\[From.From.GetName\] Suspected of Mapping Genome](https://www.stnewhorizons.org/ai/events/diplomatic.12.md) (`diplomatic.12`)
- depth 1: [Prying \[From.From.GetAdj\] Scientist](https://www.stnewhorizons.org/ai/events/diplomatic.15.md) (`diplomatic.15`)
- depth 2: [\[From.GetName\] Closes Borders](https://www.stnewhorizons.org/ai/events/diplomatic.11.md) (`diplomatic.11`)
- depth 2: [\[From.GetName\] Closes Borders](https://www.stnewhorizons.org/ai/events/diplomatic.13.md) (`diplomatic.13`)
- depth 2: [\[From.GetName\] Closes Borders](https://www.stnewhorizons.org/ai/events/diplomatic.16.md) (`diplomatic.16`)
- depth 2: [Heretical Discovery in \[From.GetName\]](https://www.stnewhorizons.org/ai/events/diplomatic.17.md) (`diplomatic.17`)
- depth 3: [\[encroaching_research_leader.GetName\] Publishes Heresy](https://www.stnewhorizons.org/ai/events/diplomatic.18.md) (`diplomatic.18`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
